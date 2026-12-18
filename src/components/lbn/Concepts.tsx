import { useRef, useState } from "react";
import { ArrowUpRight, Maximize2, X } from "lucide-react";
import { useLang } from "@/contexts/LangContext";
import { ProjectCover } from "./ProjectCover";
import psychologist from "@/assets/mock-psychologist-desktop.webp";
import psychologistPhone from "@/assets/mock-psychologist-phone.webp";
import coffee from "@/assets/mock-coffee-desktop.webp";
import coffeePhone from "@/assets/mock-coffee-phone.webp";
import depilation from "@/assets/mock-depilation-desktop.webp";
import depilationPhone from "@/assets/mock-depilation-phone.webp";
import nova from "@/assets/mock-nova-desktop.webp";
import novaPhone from "@/assets/mock-nova-phone.webp";

type Concept = {
  id: string; title: string; uaTitle?: string; image: string; phone: string;
  ua: string; en: string;
  url?: string;
};

const concepts: Concept[] = [
  {id:"psychologist",title:"Sofia Dembitska",uaTitle:"Софія Дембіцька",image:psychologist,phone:psychologistPhone,ua:"Персональний сайт психолога та коуча.",en:"Personal website for a psychologist and coach.",url:"https://irynal93.github.io/iryna/"},
  {id:"coffee",title:"VARTA COFFEE",image:coffee,phone:coffeePhone,ua:"Сайт сімейної кав’ярні з меню та атмосферною айдентикою.",en:"Family café website with a menu and a warm visual identity.",url:"https://irynal93.github.io/varta-coffe/"},
  {id:"depilation",title:"Olena — Beauty Studio",uaTitle:"Олена — Beauty Studio",image:depilation,phone:depilationPhone,ua:"Концепт сайту майстра депіляції та оформлення брів.",en:"Website concept for a hair removal and brow specialist.",url:"https://alenashugar.netlify.app/"},
  {id:"dental",title:"NOVA Dental Studio",image:nova,phone:novaPhone,ua:"Концепт сайту стоматологічної клініки з мінімалістичним дизайном.",en:"Minimalist website concept for a dental clinic.",url:"https://tubular-cucurucho-91cafc.netlify.app/"},
];

function ConceptVisual({ concept }: {concept:Concept}) {
  return <ProjectCover image={concept.image} phone={concept.phone} alt={concept.uaTitle||concept.title}/>;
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
            <ConceptVisual concept={concept}/>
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
