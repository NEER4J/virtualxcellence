import type { ImgHTMLAttributes } from "react";
import { photoSizes } from "@/content/photo-sizes";

const folder = "/assets/imgs/site/";

type Props = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  src: string;
  /** CSS object-position, so faces stay in frame. */
  focus?: string;
  /** For the main photo at the top of a page. Everything else loads when it's needed. */
  eager?: boolean;
};

/** What's known about a site photo: its size, the widths available and a tiny preview. */
export const photoInfo = (src: string) => {
  const name = src.startsWith(folder) ? src.slice(folder.length).replace(/\.webp$/, "") : "";
  const known = photoSizes[name];
  if (!known) return null;
  const [width, height, widths, preview] = known;
  return {
    width, height, widths,
    file: (w: number) => `${folder}sized/${name}-${widths.find((x) => x >= w) || widths[widths.length - 1]}.webp`,
    /** Shown behind the photo until it arrives, so there is never an empty space. */
    preview: { backgroundImage: `url(data:image/webp;base64,${preview})`, backgroundSize: "cover" },
  };
};

/** A site photo in several sizes, so the browser downloads one that fits the screen. */
const Photo = ({ src, focus, eager, alt = "", sizes = "100vw", style, ...rest }: Props) => {
  const info = photoInfo(src);
  const several = info && info.widths.length > 1;
  return (
    <img
      src={info ? info.file(Infinity) : src}
      srcSet={several ? info.widths.map((w) => `${info.file(w)} ${w}w`).join(", ") : undefined}
      sizes={several ? sizes : undefined}
      width={info?.width}
      height={info?.height}
      alt={alt}
      loading={eager ? undefined : "lazy"}
      decoding={eager ? undefined : "async"}
      fetchPriority={eager ? "high" : undefined}
      style={{ ...info?.preview, ...(focus ? { objectPosition: focus, backgroundPosition: focus } : { backgroundPosition: "50% 50%" }), ...style }}
      {...rest}
    />
  );
};

export default Photo;
