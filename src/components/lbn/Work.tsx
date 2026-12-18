import { useState } from "react";
import { useLang } from "@/contexts/LangContext";
import { ArrowUpRight } from "lucide-react";
import yakiv from "@/assets/cover-yakiv.png";
import gasha from "@/assets/cover-gasha.webp";
import riviera from "@/assets/cover-riviera.webp";
import smartum from "@/assets/cover-smartum.webp";
import cooling from "@/assets/cover-cooling.png";
import neuro from "@/assets/cover-neuro.webp";
import ugc from "@/assets/cover-ugc.webp";
import formula from "@/assets/cover-formula.webp";

const projects = [
 {name:"GASHA Diamond Atelier",image:gasha,url:"https://gashadiamond.com",ua:"Ювелірне онлайн-ательє: каталог діамантів, три мови, форми запитів та аналітика.",en:"Bespoke jewelry atelier: diamond catalog, three languages, inquiry forms and analytics.",tech:["WordPress","Polylang","GA4"],color:"#32131e"},
 {name:"RIVIERA Restaurant",image:riviera,url:"https://riviera-sanya.com",ua:"Ресторан у Китаї: двомовне меню, кошик, доставка та заявки в Telegram.",en:"Restaurant in China: bilingual menu, cart, delivery and Telegram orders.",tech:["WordPress","Telegram"],color:"#13243b"},
 {name:"Smartum Shop",image:smartum,url:"https://smartumshop.com",ua:"Інтернет-магазин.",en:"Online store.",tech:["Horoshop","E-commerce"],color:"#243044"},
 {name:"Охолодження / Cooling",image:cooling,url:"https://oholodgenia.shop",ua:"Продуктовий лендинг портативного вентилятора з формою замовлення.",en:"Product landing page for a portable fan with an order form.",tech:["Custom HTML/CSS/JS","Landing page"],color:"#c4b9af"},
 {name:"YAKIV.BUD.REM",url:"https://yakiv-bud-rem.com.ua",image:yakiv,ua:"Сайт будівельної компанії з каталогом послуг, галереєю робіт і формою заявки.",en:"Construction company website with services, project galleries and an inquiry form.",tech:["Custom HTML/CSS/JS","Business website"],color:"#bac4bc"},
 {name:"Neurocalligraphy",image:neuro,url:"https://neurocalligraphy.com.ua",ua:"Освітній вебпроєкт.",en:"Educational website.",tech:["Weblium","Landing page"],color:"#302c42"},
 {name:"UGC Creator",image:ugc,ua:"Персональний сайт-портфоліо.",en:"Personal portfolio website.",tech:["Framer","Portfolio"],color:"#302b28"},
 {name:"Формула стрункості / Formula Strunkosti",image:formula,url:"https://formulastrunkosti.com.ua",ua:"Вебпроєкт у сфері краси та здоров’я.",en:"Beauty and wellness website.",tech:["Horoshop","E-commerce"],color:"#352b35"}
];
export const Work = () => {
 const {lang}=useLang(); const ua=lang==="ua";
 const [filter,setFilter]=useState("All");
 const platforms=["All","WordPress","Horoshop","Framer","Weblium","Custom HTML/CSS/JS"];
 const visible=projects.filter(p=>filter==="All"||p.tech.includes(filter));
 return <section id="work" className="py-14 md:py-20"><div className="container">
 <div className="border-t border-border pt-8 mb-10"><p className="text-xs uppercase tracking-widest text-primary-glow mb-3">{ua?"Портфоліо":"Selected work"}</p><h2 className="font-display font-bold text-4xl md:text-5xl mb-4">{ua?"Реалізовані проєкти":"Selected projects"}</h2><p className="text-muted-foreground">{ua?"Веброзробка для локального та міжнародного бізнесу.":"Web development for local and international businesses."}</p></div>
 <div className="flex flex-wrap gap-x-5 gap-y-2 mb-8" aria-label={ua?"Фільтр за платформою":"Filter by platform"}>{platforms.map(platform=><button key={platform} type="button" aria-pressed={filter===platform} onClick={()=>setFilter(platform)} className={`px-1 py-2 border-b text-sm transition-colors ${filter===platform?"text-primary-glow border-primary":"border-transparent text-muted-foreground hover:text-foreground"}`}>{platform==="All"?(ua?"Усі проєкти":"All projects"):platform}</button>)}</div>
 <div className="grid md:grid-cols-2 gap-x-8 gap-y-12">{visible.map((p)=><article key={p.name} className="group border-b border-border overflow-hidden flex flex-col">
 <div className="aspect-[16/10] relative overflow-hidden border-b border-border" style={{background:p.image===smartum?"#515164":p.color}}>
 {p.image===smartum ?
  <div className="absolute inset-y-0 left-[8%] right-[8%] overflow-hidden">
   <img src={p.image} alt={p.name} loading="lazy" decoding="async" className="absolute right-0 w-[200%] max-w-none h-auto transition-transform duration-500 group-hover:scale-[1.02]" style={{top:"-44%",transformOrigin:"right center"}}/>
  </div>
  : p.image===yakiv||p.image===cooling ?
   <div className="h-full w-full flex flex-col items-center justify-center px-[3%]" style={{background:p.image===yakiv?"linear-gradient(145deg,#d9ddd4,#8b9a8e)":"linear-gradient(145deg,#e1d5c5,#a18e7f)"}}>
    <div className="w-[92%] rounded-t-md sm:rounded-t-xl border-[5px] sm:border-[8px] border-[#202124] bg-[#202124] overflow-hidden shadow-xl">
     <img src={p.image} alt={p.name} loading="lazy" decoding="async" className="block w-[101.1%] max-w-none h-auto transition-transform duration-500"/>
    </div>
    <div aria-hidden="true" className="w-full h-[3.2%] rounded-b-[50%] bg-gradient-to-b from-[#d4d4d4] to-[#7e8285] shadow-lg"/>
   </div>
  : <img src={p.image} alt={p.name} loading="lazy" decoding="async" className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"/>}
 </div><div className="py-5 flex flex-col flex-1"><h3 className="font-display font-semibold text-xl md:text-2xl mb-2">{p.name}</h3><p className="text-muted-foreground mb-5 flex-1">{ua?p.ua:p.en}</p><div className="flex flex-wrap gap-4 mb-4">{p.tech.map(t=><span key={t} className="text-xs text-muted-foreground">{t}</span>)}</div>{p.url&&<a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary-glow text-sm font-medium hover:underline">{ua?"Переглянути сайт":"Visit website"}<ArrowUpRight size={16}/></a>}</div>
 </article>)}</div></div></section>;
};
