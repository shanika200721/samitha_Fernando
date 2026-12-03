import sizes from "@/data/photos.json";

export type PhotoName = keyof typeof sizes;

/** Pre-sized WebP, so the site works on any static host. */
export function Photo({
  name,
  alt,
  className = "",
  vw = "(min-width: 1024px) 50vw, 100vw",
  eager = false,
}: {
  name: PhotoName;
  alt: string;
  className?: string;
  vw?: string;
  eager?: boolean;
}) {
  const s = sizes[name];
  const srcSet =
    s.sm < s.w
      ? `/photos/${name}-sm.webp ${s.sm}w, /photos/${name}-lg.webp ${s.w}w`
      : undefined;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      sizes={vw}
      srcSet={srcSet}
      src={`/photos/${name}-lg.webp`}
      width={s.w}
      height={s.h}
      alt={alt}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  );
}
