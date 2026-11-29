// GitHub Pages serves the site under /<repo>; static export has no image optimizer.
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (src: string) => (src.startsWith("/") ? basePath + src : src);

export default function imageLoader({ src }: { src: string; width: number; quality?: number }) {
  return asset(src);
}
