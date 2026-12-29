import { NextResponse } from "next/server";
import { isAdminRequest } from "@/utils/adminSession";
import { createAdminSupabaseClient } from "@/utils/adminSupabase";

export const runtime = "nodejs";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ message: "Sesi admin tidak valid. Login kembali." }, { status: 401 });
  }
  const productId = Number((await context.params).id);
  if (!Number.isSafeInteger(productId) || productId < 1) {
    return NextResponse.json({ message: "ID menu tidak valid." }, { status: 400 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ message: "File gambar tidak terbaca." }, { status: 400 });
  }
  const file = form.get("image");
  if (!(file instanceof File)) return NextResponse.json({ message: "Pilih gambar terlebih dahulu." }, { status: 400 });
  const extensions: Record<string, string> = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
  const extension = extensions[file.type];
  if (!extension) return NextResponse.json({ message: "Gunakan file JPG, PNG, atau WebP." }, { status: 415 });
  if (!file.size || file.size > 5 * 1024 * 1024) {
    return NextResponse.json({ message: "Ukuran gambar maksimal 5 MB." }, { status: 413 });
  }

  try {
    const supabase = createAdminSupabaseClient();
    const path = `${productId}/${Date.now()}.${extension}`;
    const { error: uploadError } = await supabase.storage.from("product-images").upload(
      path,
      Buffer.from(await file.arrayBuffer()),
      { contentType: file.type, cacheControl: "3600", upsert: false }
    );
    if (uploadError) throw uploadError;

    const imageUrl = supabase.storage.from("product-images").getPublicUrl(path).data.publicUrl;
    const { data, error } = await supabase.from("products").update({ image_url: imageUrl })
      .eq("id", productId).select("image_url").maybeSingle();
    if (error || !data) {
      await supabase.storage.from("product-images").remove([path]);
      if (error) throw error;
      return NextResponse.json({ message: "Menu tidak ditemukan." }, { status: 404 });
    }
    return NextResponse.json({ imageUrl: data.image_url });
  } catch (error) {
    console.error("Admin menu image upload failed:", error);
    return NextResponse.json({ message: error instanceof Error ? error.message : "Gagal menyimpan gambar." }, { status: 500 });
  }
}
