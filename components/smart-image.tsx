import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  width: number | string;
  height: number | string;
  className?: string;
  sizes?: string;
  loading?: "lazy" | "eager";
  fetchPriority?: "high" | "low" | "auto";
};

// Serves local raster images through Next's optimizer (AVIF/WebP, resized to the
// screen) while keeping the same <img> element, class and dimensions, so CSS and
// layout are unchanged. SVG, GIF and external URLs are passed through untouched.
export function SmartImage({ src, alt, width, height, className, sizes = "100vw", loading = "lazy", fetchPriority }: Props) {
  const local = src.startsWith("/") && !src.startsWith("//");
  if (!local || /\.(svg|gif)(\?|$)/i.test(src)) {
    return <img src={src} alt={alt} width={width} height={height} className={className} loading={loading} decoding="async" />;
  }
  return (
    <Image
      src={src}
      alt={alt}
      width={Number(width)}
      height={Number(height)}
      className={className}
      sizes={sizes}
      loading={loading}
      fetchPriority={fetchPriority}
    />
  );
}
