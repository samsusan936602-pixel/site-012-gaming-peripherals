"use client";

type ShopifyImageLoaderParams = {
  src: string;
  width: number;
  quality?: number;
};

export default function shopifyImageLoader({ src, width, quality }: ShopifyImageLoaderParams): string {
  if (src.startsWith("/")) {
    const localUrl = new URL(src, "https://gameforge.local");
    localUrl.searchParams.set("width", String(width));
    return `${localUrl.pathname}${localUrl.search}`;
  }

  const url = new URL(src);
  url.searchParams.set("width", String(width));

  if (quality) {
    url.searchParams.set("quality", String(quality));
  }

  return url.toString();
}
