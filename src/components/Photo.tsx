interface PhotoProps {
  readonly src: string
  readonly alt: string
  /** CSS object-position, used to keep the face in frame. */
  readonly focus: string
}

/** Black-and-white photograph, tinted by one flat layer of blue. */
export function Photo({ src, alt, focus }: PhotoProps) {
  return (
    <>
      <img src={src} alt={alt} className="photo" style={{ objectPosition: focus }} />
      <div aria-hidden="true" className="photo-layer" />
    </>
  )
}
