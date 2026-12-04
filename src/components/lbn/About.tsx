import iryna from "@/assets/iryna-portrait.png";
import { useLang } from "@/contexts/LangContext";
import { translations as T } from "@/i18n/translations";
export const About=()=>{
 const {lang}=useLang();
 return <section id="about" className="py-14 md:py-20"><div className="container"><div className="border-t border-border pt-8 grid lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-20">
 <div><p className="font-mono text-xs uppercase tracking-widest text-primary-glow mb-4">{T.about.tag[lang]}</p><h2 className="font-display font-bold text-4xl md:text-5xl mb-4">{T.about.title[lang]}</h2><p className="text-muted-foreground">{T.about.role[lang]}</p></div>
 <div className="grid sm:grid-cols-[minmax(0,1fr)_minmax(160px,220px)] gap-6 lg:gap-8 items-start"><div className="space-y-5"><p className="text-xl md:text-2xl leading-relaxed">{T.about.p1[lang]}</p><p className="text-base md:text-lg text-muted-foreground leading-relaxed">{T.about.p2[lang]}</p><div className="flex flex-wrap gap-x-5 gap-y-2 pt-3">{T.about.tags[lang].map(tag=><span key={tag} className="text-sm text-primary-glow">{tag}</span>)}</div></div><figure className="w-full max-w-[220px]"><img src={iryna} alt="Iryna Liubynetska, founder of LBN Flow" width={1023} height={1537} loading="lazy" className="w-full h-auto object-cover"/><figcaption className="text-xs text-muted-foreground mt-3">Iryna Liubynetska</figcaption></figure></div>
 </div></div></section>;
};