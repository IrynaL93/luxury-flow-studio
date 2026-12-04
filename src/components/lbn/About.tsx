import { useLang } from "@/contexts/LangContext";
import { translations as T } from "@/i18n/translations";
export const About=()=>{
 const {lang}=useLang();
 return <section id="about" className="py-14 md:py-20"><div className="container"><div className="border-t border-border pt-8 grid lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-20">
 <div><p className="font-mono text-xs uppercase tracking-widest text-primary-glow mb-4">{T.about.tag[lang]}</p><h2 className="font-display font-bold text-4xl md:text-5xl mb-4">{T.about.title[lang]}</h2><p className="text-muted-foreground">{T.about.role[lang]}</p></div>
 <div className="space-y-5 max-w-3xl"><p className="text-xl md:text-2xl leading-relaxed">{T.about.p1[lang]}</p><p className="text-base md:text-lg text-muted-foreground leading-relaxed">{T.about.p2[lang]}</p><div className="flex flex-wrap gap-x-5 gap-y-2 pt-3">{T.about.tags[lang].map(tag=><span key={tag} className="text-sm text-primary-glow">{tag}</span>)}</div></div>
 </div></div></section>;
};