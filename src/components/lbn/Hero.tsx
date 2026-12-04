import { useLang } from "@/contexts/LangContext";
import { ArrowUpRight, ArrowDown } from "lucide-react";

export const Hero = () => {
 const {lang}=useLang(); const ua=lang==="ua";
 return <section id="top" className="pt-28 md:pt-36 pb-16 md:pb-24">
 <div className="container">
 <div className="flex justify-between gap-4 border-b border-border pb-4 mb-10 font-mono text-[11px] uppercase tracking-widest text-muted-foreground"><span>LBN FLOW / DIGITAL STUDIO</span><span className="text-right">WEB · CRM · AUTOMATION</span></div>
 <div className="grid lg:grid-cols-[1.65fr_1fr] gap-8 lg:gap-16 items-end">
 <div><h1 className="font-display font-bold text-[clamp(2.7rem,6vw,5.6rem)] leading-[1.03] tracking-tight mb-7">{ua?"Сайти. CRM.":"Websites. CRM."}<br/><span className="text-foreground">{ua?"Автоматизація.":"Automation."}</span></h1>
 <p className="max-w-xl text-lg text-muted-foreground leading-relaxed mb-9">{ua?"Створюємо сайти, інтегруємо CRM та автоматизуємо бізнес-процеси. Від першої ідеї до робочої системи.":"Web development, CRM integrations and business automation. From the first idea to a working system."}</p>
 <div className="flex flex-wrap items-center gap-5"><a href="#contact" className="inline-flex items-center gap-4 bg-primary text-primary-foreground font-semibold px-6 py-4 hover:opacity-90 transition">{ua?"Обговорити проєкт":"Discuss your project"}<ArrowUpRight size={19}/></a><a href="#work" className="inline-flex items-center gap-2 border-b border-border py-3 hover:text-primary-glow transition">{ua?"Наші роботи":"Selected work"}<ArrowDown size={16}/></a></div></div>
 <div className="border-t border-border pt-5 lg:mb-2"><p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-4">{ua?"Напрями роботи":"Areas of expertise"}</p>{(ua?["Веброзробка","CRM та інтеграції","Автоматизація"]:["Web development","CRM & integrations","Automation"]).map((item,i)=><a key={item} href="#services" className="flex items-center gap-4 py-4 border-b border-border hover:text-primary-glow transition-colors"><span className="font-mono text-xs text-primary-glow">0{i+1}</span><span className="flex-1 text-lg">{item}</span><ArrowUpRight size={16}/></a>)}</div>
 </div></div></section>;
};