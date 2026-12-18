import { useState } from "react";
import { useLang } from "@/contexts/LangContext";
import { translations as T } from "@/i18n/translations";
import logo from "@/assets/logo.png";
import { Menu, X, ArrowUpRight } from "lucide-react";
const links=[{id:"about",key:"about"},{id:"services",key:"services"},{id:"work",key:"work"},{id:"concepts",key:"concepts"},{id:"process",key:"process"},{id:"stack",key:"stack"},{id:"contact",key:"contact"}] as const;
export const Navbar=()=>{
 const {lang,setLang}=useLang(); const [open,setOpen]=useState(false);
 return <header className="fixed inset-x-0 top-0 z-50 bg-background border-b border-border"><div className="container">
 <nav className="flex items-center justify-between gap-3 h-[72px]" aria-label={lang==="ua"?"Головна навігація":"Main navigation"}>
 <a href="#top" onClick={()=>setOpen(false)} className="flex items-center gap-2 shrink-0"><img src={logo} alt="" className="h-9 w-9 object-contain"/><span className="font-display font-semibold text-sm tracking-tight">LBN Flow</span></a>
 <ul className="hidden xl:flex items-center gap-5">{links.filter(l=>l.id!=="contact").map(l=><li key={l.id}><a href={`#${l.id}`} className="text-sm text-muted-foreground hover:text-foreground transition-colors">{l.key==="concepts"?(lang==="ua"?"Концепти":"Concepts"):T.nav[l.key][lang]}</a></li>)}</ul>
 <div className="flex items-center gap-3 sm:gap-5"><div className="flex items-center gap-2 font-mono text-xs">{(["ua","en"] as const).map((code,i)=><span key={code} className="flex items-center gap-2">{i===1&&<span className="text-muted-foreground">/</span>}<button type="button" aria-pressed={lang===code} onClick={()=>setLang(code)} className={lang===code?"text-primary-glow font-bold":"text-muted-foreground hover:text-foreground"}>{code.toUpperCase()}</button></span>)}</div>
 <a href="#contact" className="hidden sm:inline-flex items-center gap-2 border border-border px-4 py-2.5 text-sm hover:border-primary transition-colors">{T.nav.cta[lang]}<ArrowUpRight size={15}/></a>
 <button type="button" className="xl:hidden p-2" aria-expanded={open} aria-controls="mobile-nav" aria-label={lang==="ua"?"Меню":"Menu"} onClick={()=>setOpen(v=>!v)}>{open?<X size={22}/>:<Menu size={22}/>}</button></div></nav>
 {open&&<ul id="mobile-nav" className="xl:hidden border-t border-border pb-4 max-h-[70vh] overflow-auto">{links.map((l,i)=><li key={l.id}><a href={`#${l.id}`} onClick={()=>setOpen(false)} className="flex items-center gap-4 border-b border-border py-4"><span className="font-mono text-xs text-primary-glow">{String(i+1).padStart(2,"0")}</span>{l.key==="concepts"?(lang==="ua"?"Концепти":"Concepts"):T.nav[l.key][lang]}</a></li>)}</ul>}</div></header>;
};