import { useLang } from "@/contexts/LangContext";
import { translations as T } from "@/i18n/translations";
import { ArrowRight } from "lucide-react";

export const Process = () => {
 const {lang}=useLang(); const ua=lang==="ua"; const steps=T.process.steps[lang];
 return <section id="process" className="py-16 md:py-24"><div className="container">
 <div className="border-t border-border pt-6 grid md:grid-cols-[1fr_1fr] gap-5 items-end mb-10 md:mb-14">
 <div><p className="font-mono text-xs uppercase tracking-widest text-primary-glow mb-4">{ua?"Метод роботи":"Our method"}</p><h2 className="font-display font-bold text-4xl md:text-5xl">{T.process.title[lang]}</h2></div>
 <p className="text-muted-foreground max-w-sm md:justify-self-end">{ua?"Від першої розмови до запуску. Зрозумілі етапи та послідовна реалізація.":"From the first conversation to launch. Clear stages and a structured implementation."}</p></div>
 <ol className="grid grid-cols-1 sm:grid-cols-2 lg:flex lg:items-stretch gap-x-6 gap-y-8">
 {steps.map((step,i)=><li key={step.t} className="relative min-w-0 lg:flex-1 border-t border-primary/60 pt-5 pb-2">
 <div className="flex items-center justify-between mb-5"><span className="font-mono text-3xl font-normal text-primary-glow">{String(i+1).padStart(2,"0")}</span>{i<steps.length-1&&<ArrowRight size={18} className="text-muted-foreground hidden lg:block" aria-hidden="true"/>}</div>
 <h3 className="font-display font-semibold text-lg mb-2 leading-tight">{step.t}</h3><p className="text-sm leading-relaxed text-muted-foreground">{step.d}</p></li>)}
 </ol></div></section>;
};