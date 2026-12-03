import { useState } from "react";
import { useLang } from "@/contexts/LangContext";
import { ArrowUpRight, Globe } from "lucide-react";
import unek from "@/assets/case-unek.png";
import ugc from "@/assets/case-ugc.jpg";

const projects = [
 {name:"GASHA Diamond Atelier",url:"https://gashadiamond.com",ua:"Ювелірне онлайн-ательє: каталог діамантів, три мови, форми запитів та аналітика.",en:"Bespoke jewelry atelier: diamond catalog, three languages, inquiry forms and analytics.",tech:["WordPress","Polylang","GA4"],color:"#32131e"},
 {name:"RIVIERA Restaurant",url:"https://riviera-sanya.com",ua:"Ресторан у Китаї: двомовне меню, кошик, доставка та заявки в Telegram.",en:"Restaurant in China: bilingual menu, cart, delivery and Telegram orders.",tech:["WordPress","Telegram"],color:"#13243b"},
 {name:"Smartum Shop",url:"https://smartumshop.com",ua:"Інтернет-магазин.",en:"Online store.",tech:["Horoshop","E-commerce"],color:"#243044"},
 {name:"Сорока Ворона / Soroka Vorona",url:"https://sorokavoronabooks.com.ua",ua:"Продуктовий лендинг для дитячої книжки.",en:"Product landing page for a children’s book.",tech:["Custom HTML/CSS/JS","Landing page"],color:"#30352e"},
 {name:"UNEK Energy",url:"https://unekenergy.com.ua",image:unek,ua:"Корпоративний сайт енергетичної компанії.",en:"Corporate website for an energy company.",tech:["WordPress","B2B"],color:"#192d36"},
 {name:"Neurocalligraphy",url:"https://neurocalligraphy.com.ua",ua:"Освітній вебпроєкт.",en:"Educational website.",tech:["Weblium","Landing page"],color:"#302c42"},
 {name:"UGC Creator",image:ugc,ua:"Персональний сайт-портфоліо.",en:"Personal portfolio website.",tech:["Framer","Portfolio"],color:"#302b28"},
 {name:"Формула стрункості / Formula Strunkosti",url:"https://formulastrunkosti.com.ua",ua:"Вебпроєкт у сфері краси та здоров’я.",en:"Beauty and wellness website.",tech:["Horoshop","E-commerce"],color:"#352b35"}
];
export const Work = () => {
 const {lang}=useLang(); const ua=lang==="ua";
 const [filter,setFilter]=useState("All");
 const platforms=["All","WordPress","Horoshop","Framer","Weblium","Custom HTML/CSS/JS"];
 const visible=projects.filter(p=>filter==="All"||p.tech.includes(filter));
 return <section id="work" className="py-20 md:py-24"><div className="container">
 <div className="mb-10 max-w-3xl"><p className="text-xs uppercase tracking-widest text-primary-glow mb-3">{ua?"Портфоліо":"Selected work"}</p><h2 className="font-display font-bold text-4xl md:text-5xl mb-4">{ua?"Реалізовані проєкти":"Selected projects"}</h2><p className="text-muted-foreground">{ua?"Веброзробка для локального та міжнародного бізнесу.":"Web development for local and international businesses."}</p></div>
 <div className="flex flex-wrap gap-2 mb-8" aria-label={ua?"Фільтр за платформою":"Filter by platform"}>{platforms.map(platform=><button key={platform} type="button" aria-pressed={filter===platform} onClick={()=>setFilter(platform)} className={`px-4 py-2 rounded-md border text-sm transition-colors ${filter===platform?"bg-primary text-primary-foreground border-primary":"border-border text-muted-foreground hover:text-foreground"}`}>{platform==="All"?(ua?"Усі проєкти":"All projects"):platform}</button>)}</div>
 <div className="grid md:grid-cols-2 gap-6">{visible.map((p,i)=><article key={p.name} className="group border border-border bg-card rounded-xl overflow-hidden flex flex-col">
 <div className="aspect-[16/10] relative overflow-hidden border-b border-border" style={{background:p.color}}>
 {p.image?<img src={p.image} alt={p.name} loading="lazy" className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"/>:<div className="h-full flex flex-col items-center justify-center gap-3 p-8 text-center"><Globe size={28} className="text-white/60"/><span className="font-display text-2xl md:text-3xl text-white">{p.name}</span><span className="text-sm text-white/70">{p.url?.replace("https://","")}</span></div>}
 <span className="absolute top-3 left-3 bg-background/90 text-xs px-2 py-1 rounded font-mono">{String(i+1).padStart(2,"0")}</span>
 </div><div className="p-5 md:p-7 flex flex-col flex-1"><h3 className="font-display font-semibold text-xl md:text-2xl mb-2">{p.name}</h3><p className="text-muted-foreground mb-5 flex-1">{ua?p.ua:p.en}</p><div className="flex flex-wrap gap-2 mb-4">{p.tech.map(t=><span key={t} className="text-xs border border-border rounded px-2 py-1">{t}</span>)}</div>{p.url&&<a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary-glow text-sm font-medium hover:underline">{ua?"Переглянути сайт":"Visit website"}<ArrowUpRight size={16}/></a>}</div>
 </article>)}</div></div></section>;
};
