import { useLang } from "@/contexts/LangContext";
import { translations as T } from "@/i18n/translations";
import { ArrowUpRight } from "lucide-react";

export const Services = () => {
 const {lang}=useLang(); const ua=lang==="ua"; const items=T.services.items[lang];
 return <section id="services" className="py-14 md:py-20"><div className="container">
 <div className="border-t border-border pt-8 grid lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-20">
 <div><p className="font-mono text-xs uppercase tracking-widest text-primary-glow mb-4">01 / {ua?"Експертиза":"Expertise"}</p><h2 className="font-display font-bold text-4xl md:text-5xl mb-5">{ua?"Що ми робимо":"What we do"}</h2><p className="text-muted-foreground max-w-sm">{ua?"Розробка та інтеграції, які працюють разом.":"Development and integrations designed to work together."}</p></div>
 <div className="border-t border-border">{items.map((s,i)=><article key={s.t} className="grid grid-cols-[32px_1fr] gap-4 border-b border-border py-7 md:py-9"><span className="font-mono text-xs text-primary-glow pt-2">{String(i+1).padStart(2,"0")}</span><div><h3 className="font-display font-semibold text-2xl md:text-3xl mb-3">{s.t}</h3><p className="text-muted-foreground mb-4">{s.d}</p><div className="flex flex-wrap gap-x-4 gap-y-2">{s.f.map(f=><span key={f} className="text-xs text-foreground/80 border-l border-primary/60 pl-2">{f}</span>)}</div></div></article>)}
 <a href="#contact" className="inline-flex items-center gap-2 mt-7 text-primary-glow font-medium text-sm hover:underline">{ua?"Обговорити завдання":"Discuss your requirements"}<ArrowUpRight size={16}/></a></div>
 </div></div></section>;
};