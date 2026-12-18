type Props = {image: string; alt: string; archived?: boolean};

/** Shared editorial treatment: authentic website screenshots, not simulated devices. */
export function ProjectCover({image, alt, archived = false}: Props) {
  return (
    <div className="aspect-[16/10] w-full relative overflow-hidden flex items-center justify-center border border-[#354150] bg-[#222d3b]" style={{background:"linear-gradient(150deg, #374353 0%, #222c39 100%)"}}>
      <div className="relative w-[92%] aspect-[2.17/1] overflow-hidden rounded-[5px] sm:rounded-lg bg-[#e8ebee] shadow-[0_12px_34px_rgba(0,0,0,0.38)] ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none">
        {archived ? (
          <img src={image} alt={alt} loading="lazy" decoding="async" className="absolute max-w-none h-auto" style={{width:"158.42%",left:"-19.36%",top:"-25.5%"}} />
        ) : (
          <img src={image} alt={alt} loading="lazy" decoding="async" className="absolute left-0 top-0 w-[101.1%] max-w-none h-full object-cover object-left-top"/>
        )}
      </div>
    </div>
  );
}
