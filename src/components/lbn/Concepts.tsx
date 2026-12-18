import { useRef, useState } from "react";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import psychologist from "@/assets/concept-psychologist.png";
import coffee from "@/assets/concept-coffee.png";
import depilation from "@/assets/concept-depilation-live.jpg";
import nova from "@/assets/concept-nova-live.jpg";

type Concept = {
  id: string; title: string; uaTitle?: string; image: string;
  ua: string; en: string; tint: string; format: "screen" | "hero" | "art";
  url?: string;
};

const concepts: Concept[] = [
  {id:"psychologist",title:"Sofia Dembitska",uaTitle:"Софія Дембіцька",image:psychologist,ua:"Персональний сайт психолога та коуча.",en:"Personal website for a psychologist and coach.",format:"screen",tint:"#d7d1c7",url:"https://irynal93.github.io/iryna/"},
  {id:"coffee",title:"VARTA COFFEE",image:coffee,ua:"Сайт сімейної кав’ярні з меню та атмосферною айдентикою.",en:"Family café website with a menu and a warm visual identity.",format:"screen",tint:"#a8937f",url:"https://irynal93.github.io/varta-coffe/"},
  {id:"depilation",title:"Olena — Beauty Studio",uaTitle:"Олена — Beauty Studio",image:depilation,ua:"Концепт сайту майстра депіляції та оформлення брів.",en:"Website concept for a hair removal and brow specialist.",format:"screen",tint:"#d8c5b5",url:"https://alenashugar.netlify.app/"},
  {id:"dental",title:"NOVA Dental Studio",image:nova,ua:"Концепт сайту стоматологічної клініки з мінімалістичним дизайном.",en:"Minimalist website concept for a dental clinic.",format:"screen",tint:"#d9d5c8",url:"https://tubular-cucurucho-91cafc.netlify.app/"},
];

function ConceptVisual({ concept }: {concept:Concept}) {
  return <div className="aspect-[16/10] w-full overflow-hidden flex flex-col items-center justify-center" style={{background:concept.tint}}>
    {concept.format==="art" ? <img src={concept.image} alt="NOVA Dental Studio — design mockup" loading="lazy" decoding="async" className="w-full h-full object-cover object-center"/> :
      <div className="w-[88%]">
        <div className="rounded-t-md sm:rounded-t-xl border-[5px] sm:border-[7px] border-[#242624] overflow-hidden bg-[#242624] shadow-xl">
          {concept.format==="hero" ?
            <div className="relative w-full aspect-[2.36/1] bg-[#f8f2eb] text-[#2e2420] overflow-hidden" style={{containerType:"inline-size"}}>
              <img src={concept.image} alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-center"/>
              <div className="absolute inset-0" style={{background:"linear-gradient(90deg, rgba(255,250,245,.83) 0%, rgba(255,250,245,.45) 52%, transparent 78%)"}}/>
              <div aria-hidden="true" className="absolute left-[4%] right-[4%] top-[5%] rounded-full flex items-center justify-between px-[4%] py-[2%] bg-[#fffaf5]/90 shadow-sm" style={{fontSize:"clamp(6px,1.6cqw,15px)"}}>
                <strong>Олена · Beauty Studio</strong><span className="opacity-80">Про мене · Послуги · Прайс</span>
              </div>
              <div className="absolute left-[7%] top-[26%] w-[60%]">
                <span className="uppercase tracking-widest text-[#6e5141] font-semibold block mb-[3%]" style={{fontSize:"clamp(5px,1.5cqw,14px)"}}>Beauty studio in Kropyvnytskyi</span>
                <span className="font-serif font-bold leading-tight block" style={{fontSize:"clamp(12px,4.6cqw,54px)"}}>Депіляція та оформлення брів у Кропивницькому</span>
                <span className="block text-[#6b625d] mt-[3%]" style={{fontSize:"clamp(6px,1.65cqw,19px)"}}>Професійний шугаринг та архітектура брів</span>
              </div>
            </div> :
            <img src={concept.image} alt={concept.uaTitle||concept.title} loading="lazy" decoding="async" className="block w-[101.1%] max-w-none h-auto"/>
          }
        </div>
        <div aria-hidden="true" className="-ml-[4%] w-[108%] h-2 sm:h-3 rounded-b-[50%] bg-gradient-to-b from-[#d4d4d4] to-[#7e8285] shadow-md"/>
      </div>
    }
  </div>;
}

export const Concepts = () => {
  const {lang}=useLang(); const ua=lang==="ua";
  const [selected,setSelected]=useState<Concept|null>(null);
  const dialogRef=useRef<HTMLDialogElement>(null);
  const open=(concept:Concept)=>{setSelected(concept);dialogRef.current?.showModal();};
  return <section id="concepts" className="py-14 md:py-20">
    <div className="container">
      <div className="border-t border-border pt-8 mb-10">
        <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">{ua?"Дизайн-концепти":"Design concepts"}</h2>
        <p className="text-muted-foreground max-w-2xl">{ua?"Демонстраційні роботи для різних сфер бізнесу. Ідеї, стиль та можливості веброзробки — окремо від реалізованих клієнтських проєктів.":"Demonstration projects across industries, exploring design and web development separately from delivered client work."}</p>
      </div>
      <div className="grid md:grid-cols-2 gap-x-8 gap-y-12">
        {concepts.map(concept=><article key={concept.id} className="group border-b border-border overflow-hidden flex flex-col">
          <button type="button" onClick={()=>open(concept)} className="relative block w-full text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary" aria-label={ua?"Переглянути концепт "+(concept.uaTitle||concept.title):"View concept "+concept.title}>
            <div className="overflow-hidden"><div className="transition-transform duration-500 group-hover:scale-[1.025] motion-reduce:transform-none"><ConceptVisual concept={concept}/></div></div>
            <span className="absolute bottom-3 right-3 rounded-full bg-background/90 p-2 text-foreground"><Maximize2 size={16}/></span>
          </button>
          <div className="py-5 flex flex-col flex-1">
            <h3 className="font-display font-semibold text-xl md:text-2xl mb-2">{ua?(concept.uaTitle||concept.title):concept.title}</h3>
            <p className="text-muted-foreground mb-4 flex-1">{ua?concept.ua:concept.en}</p>
            <div className="flex flex-wrap gap-5 text-sm items-center">
              <button type="button" onClick={()=>open(concept)} className="text-primary-glow font-medium hover:underline">{ua?"Переглянути концепт":"View concept"}</button>
              {concept.url&&<a href={concept.url} target="_blank" rel="noopener noreferrer" className="inline-flex gap-2 items-center text-muted-foreground hover:text-foreground">{ua?"Відкрити демо":"Open demo"}<ArrowUpRight size={15}/></a>}
            </div>
          </div>
        </article>)}
      </div>
    </div>
    <dialog ref={dialogRef} aria-labelledby="concept-preview-title" onClose={()=>setSelected(null)} onClick={event=>{if(event.target===event.currentTarget)dialogRef.current?.close();}} className="fixed inset-0 m-auto w-[calc(100%_-_24px)] max-w-5xl max-h-[90vh] overflow-auto rounded-lg border border-border bg-background text-foreground p-0 backdrop:bg-black/80">
      {selected&&<div>
        <div className="flex items-center justify-between p-4 sm:p-5">
          <h2 id="concept-preview-title" className="font-display font-semibold text-xl">{ua?(selected.uaTitle||selected.title):selected.title}</h2>
          <button type="button" onClick={()=>dialogRef.current?.close()} aria-label={ua?"Закрити":"Close"} className="rounded-full p-2 hover:bg-secondary"><X size={24}/></button>
        </div>
        <div className="px-3 sm:px-5"><ConceptVisual concept={selected}/></div>
        <div className="p-4 sm:p-5"><p className="text-muted-foreground mb-3">{ua?selected.ua:selected.en}</p>{selected.url&&<a href={selected.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary-glow hover:underline">{ua?"Відкрити демо":"Open demo"}<ArrowUpRight size={16}/></a>}</div>
      </div>}
    </dialog>
  </section>;
};
