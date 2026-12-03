import { useLang } from "@/contexts/LangContext";
import iryna from "@/assets/iryna-portrait.png";
import { ArrowUpRight, ArrowDown } from "lucide-react";

export const Hero = () => {
 const {lang}=useLang(); const ua=lang==="ua";
 return <section id="top" className="pt-28 md:pt-36 pb-16 md:pb-24">
 <div className="container">
 <div className="flex justify-between gap-4 border-b border-border pb-4 mb-10 font-mono text-[11px] uppercase tracking-widest text-muted-foreground"><span>LBN FLOW / DIGITAL STUDIO</span><span className="text-right">WEB · CRM · AUTOMATION</span></div>
 <div className="grid lg:grid-cols-[1.6fr_1fr] gap-10 lg:gap-16 items-end">
 <div><h1 className="font-display font-bold text-[clamp(2.7rem,6vw,5.6rem)] leading-[1.03] tracking-tight mb-7">{ua?"Розробляємо цифрові":"We build digital"}<br/><span className="text-primary-glow">{ua?"рішення для бізнесу.":"solutions for business."}</span></h1>
 <p className="max-w-xl text-lg text-muted-foreground leading-relaxed mb-9">{ua?"Створюємо сайти, інтегруємо CRM та автоматизуємо бізнес-процеси. Від першої ідеї до робочої системи.":"Web development, CRM integrations and business automation. From the first idea to a working system."}</p>
 <div className="flex flex-wrap items-center gap-5"><a href="#contact" className="inline-flex items-center gap-4 bg-primary text-primary-foreground font-semibold px-6 py-4 rounded-md hover:opacity-90 transition">{ua?"Обговорити проєкт":"Discuss your project"}<ArrowUpRight size={19}/></a><a href="#work" className="inline-flex items-center gap-2 border-b border-border py-3 hover:text-primary-glow transition">{ua?"Наші роботи":"Selected work"}<ArrowDown size={16}/></a></div></div>
 <figure className="max-w-md w-full lg:justify-self-end"><div className="aspect-[4/5] overflow-hidden border border-border bg-card"><img src={iryna} alt="Iryna Liubynetska, founder of LBN Flow" className="w-full h-full object-cover object-center" width={1023} height={1537}/></div><figcaption className="flex justify-between gap-3 border-b border-border py-3 text-xs"><span>Iryna Liubynetska</span><span className="text-muted-foreground">{ua?"Засновниця студії":"Studio founder"}</span></figcaption></figure>
 </div></div></section>;
};