export type PreparedCommunityImage = { mime: string; data: string; previewUrl: string };

const TARGET_IMAGE_BYTES = 450 * 1024;
const MAX_IMAGE_BYTES = 1_500_000;

export async function prepareCommunityImage(file: File): Promise<PreparedCommunityImage> {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('Elige una imagen JPG, PNG o WebP.');
  }
  if (file.size > 20 * 1024 * 1024) {
    throw new Error('La imagen original supera 20 MB. Reduce su tamaño antes de seleccionarla.');
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const source = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('No se pudo abrir la imagen.'));
      image.src = objectUrl;
    });
    const scale = Math.min(1, 1400 / Math.max(source.width, source.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(source.width * scale));
    canvas.height = Math.max(1, Math.round(source.height * scale));
    const context = canvas.getContext('2d');
    if (!context) throw new Error('No se pudo procesar la imagen.');
    context.drawImage(source, 0, 0, canvas.width, canvas.height);

    let mime = 'image/webp';
    let quality = 0.82;
    let blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, mime, quality));
    if (!blob) {
      mime = 'image/jpeg';
      blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, mime, quality));
    }
    while (blob && blob.size > TARGET_IMAGE_BYTES && quality > 0.38) {
      quality = Math.max(0.38, quality - 0.08);
      blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, mime, quality));
    }
    if (!blob || blob.size > MAX_IMAGE_BYTES) throw new Error('No se pudo comprimir la imagen por debajo de 1,5 MB. Prueba con otra foto.');
    const data = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result).split(',')[1] || '');
      reader.onerror = () => reject(new Error('No se pudo leer la imagen procesada.'));
      reader.readAsDataURL(blob);
    });
    return { mime, data, previewUrl: URL.createObjectURL(blob) };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
