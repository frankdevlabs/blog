type Props = {
  value: {
    alt?: string;
    caption?: string;
    asset?: {
      url?: string;
      metadata?: {
        dimensions?: { width: number; aspectRatio: number };
        palette?: { dominant?: { background?: string } };
      };
    } | null;
  };
};

/* The column of text is at most this wide, and an image fills the column. */
const MAX_WIDTH = 688;

/* An image inside a text, from the image server of Sanity. The sizes are in the HTML, so the text
   does not jump while the image loads. Until then the image shows its main color. */
const Figure = ({ value }: Props) => {
  const asset = value.asset;
  if (!asset || !asset.url) return null;
  const dimensions = asset.metadata?.dimensions;
  const width = MAX_WIDTH;
  const height = dimensions ? Math.round(width / dimensions.aspectRatio) : undefined;
  const src = (w: number) => `${asset.url}?w=${w}&fit=max&auto=format`;
  /* Sanity never makes an image larger than its file, so a size above that is left out. */
  const widths = [width / 2, width, width * 2].filter(
    (w) => !dimensions || w <= dimensions.width || w === width,
  );
  return (
    <figure>
      <img
        src={src(width)}
        srcSet={widths.map((w) => `${src(w)} ${w}w`).join(", ")}
        sizes={`(min-width: ${width + 40}px) ${width}px, calc(100vw - 4rem)`}
        width={width}
        height={height}
        alt={value.alt || ""}
        loading="lazy"
        decoding="async"
        style={{ backgroundColor: asset.metadata?.palette?.dominant?.background }}
      />
      {value.caption && <figcaption>{value.caption}</figcaption>}
    </figure>
  );
};

export default Figure;
