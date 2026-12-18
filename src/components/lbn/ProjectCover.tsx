type Props = { image: string; alt: string };

/** Each complete mockup is one precomposed image. Devices remain fixed on hover. */
export function ProjectCover({ image, alt }: Props) {
  return (
    <div className="relative w-full aspect-[1440/901] overflow-hidden bg-[#c6c6c5]">
      <img src={image} alt={alt} width={1440} height={901}
        loading="lazy" decoding="async" className="block w-full h-full object-contain"
        style={{ transform: "none", transition: "none" }} />
    </div>
  );
}
