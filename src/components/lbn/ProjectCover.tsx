import studio from "@/assets/cover-formula.webp";

type Props = { image: string; phone: string; alt: string };

/** A single photographic device composition; only the website screens change. */
export function ProjectCover({ image, phone, alt }: Props) {
  return (
    <div className="relative w-full aspect-[1440/901] overflow-hidden bg-[#c6c6c5]">
      <div className="absolute inset-0 transition-transform duration-500 group-hover:scale-[1.015] motion-reduce:transform-none">
        <img src={studio} alt="" aria-hidden="true" loading="lazy" decoding="async"
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          style={{ filter: "saturate(.23) brightness(.92)" }} />
        {/* Mask the existing display, preserving the photographed aluminum body, bezel and keyboard. */}
        <div className="absolute overflow-hidden bg-[#f2f2f2]"
          style={{ left: "13.54%", top: "9.32%", width: "66.04%", height: "71.82%", borderRadius: ".85% / 1.24%" }}>
          <img src={image} alt={alt} loading="lazy" decoding="async" className="w-full h-full object-cover object-top" />
        </div>
        {/* The upright phone has a genuine portrait screenshot and an independent screen mask. */}
        <div className="absolute overflow-hidden bg-[#f7f7f7]"
          style={{ left: "82.71%", top: "33.96%", width: "15.14%", height: "56.05%", borderRadius: "11.93% / 5.15%" }}>
          <img src={phone} alt="" aria-hidden="true" loading="lazy" decoding="async"
            className="absolute w-full object-cover object-top" style={{ top: "5.94%", height: "94.06%" }} />
          <div aria-hidden="true" className="absolute bg-[#080809] rounded-full"
            style={{ left: "34.86%", top: "1.39%", width: "30.73%", height: "3.96%" }} />
        </div>
      </div>
    </div>
  );
}
