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

/** A site photo in several sizes, so the browser downloads one that fits the screen. */
const Photo = ({ src, focus, eager, alt = "", sizes = "100vw", style, ...rest }: Props) => {
  const name = src.startsWith(folder) ? src.slice(folder.length).replace(/\.webp$/, "") : "";
  const known = photoSizes[name];
  const file = (w: number) => `${folder}sized/${name}-${w}.webp`;
  return (
    <img
      src={known ? file(known[2][known[2].length - 1]) : src}
      srcSet={known && known[2].length > 1 ? known[2].map((w) => `${file(w)} ${w}w`).join(", ") : undefined}
      sizes={known && known[2].length > 1 ? sizes : undefined}
      width={known?.[0]}
      height={known?.[1]}
      alt={alt}
      loading={eager ? undefined : "lazy"}
      decoding={eager ? undefined : "async"}
      fetchPriority={eager ? "high" : undefined}
      style={focus ? { objectPosition: focus, ...style } : style}
      {...rest}
    />
  );
};

export default Photo;
