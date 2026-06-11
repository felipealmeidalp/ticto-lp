/**
 * Fotos da galeria ("Confira alguns dos momentos inesquecíveis...").
 * As duas fotos `large` ocupam 2×2 no grid desktop; as demais ficam 1×1.
 * A ordem (1..6) reproduz o arranjo bento do original.
 */
export interface GalleryPhoto {
  src: string;
  width: number;
  height: number;
  large?: boolean;
}

export const galleryPhotos: GalleryPhoto[] = [
  { src: "/images/gallery-1.avif", width: 353, height: 360 },
  { src: "/images/gallery-2.avif", width: 353, height: 360 },
  { src: "/images/gallery-3.avif", width: 722, height: 712, large: true },
  { src: "/images/gallery-4.avif", width: 722, height: 712, large: true },
  { src: "/images/gallery-5.avif", width: 353, height: 360 },
  { src: "/images/gallery-6.avif", width: 353, height: 360 },
];
