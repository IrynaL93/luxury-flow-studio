import { useState } from "react";
import { useLang } from "@/contexts/LangContext";
import { ArrowUpRight } from "lucide-react";
import { ProjectCover } from "./ProjectCover";
import yakiv from "@/assets/mock-yakiv-desktop.webp";
import yakivPhone from "@/assets/mock-yakiv-phone.webp";
import gasha from "@/assets/mock-gasha-desktop.webp";
import gashaPhone from "@/assets/mock-gasha-phone.webp";
import riviera from "@/assets/mock-riviera-desktop.webp";
import rivieraPhone from "@/assets/mock-riviera-phone.webp";
import smartum from "@/assets/mock-smartum-desktop.webp";
import smartumPhone from "@/assets/mock-smartum-phone.webp";
import cooling from "@/assets/mock-cooling-desktop.webp";
import coolingPhone from "@/assets/mock-cooling-phone.webp";
import neuro from "@/assets/mock-neuro-desktop.webp";
import neuroPhone from "@/assets/mock-neuro-phone.webp";
import ugc from "@/assets/mock-ugc-desktop.webp";
import ugcPhone from "@/assets/mock-ugc-phone.webp";
import formula from "@/assets/mock-formula-desktop.webp";
import formulaPhone from "@/assets/mock-formula-phone.webp";

const projects = [
 {name:"GASHA Diamond Atelier",image:gasha,phone:gashaPhone,url:"https://gashadiamond.com",ua:"Ювелірне онлайн-ательє: каталог діамантів, три мови, форми запитів та аналітика.",en:"Bespoke jewelry atelier: diamond catalog, three languages, inquiry forms and analytics.",tech:["WordPress","Polylang","GA4"]},
 {name:"RIVIERA Restaurant",image:riviera,phone:rivieraPhone,url:"https://riviera-sanya.com",ua:"Ресторан у Китаї: двомовне меню, кошик, доставка та заявки в Telegram.",en:"Restaurant in China: bilingual menu, cart, delivery and Telegram orders.",tech:["WordPress","Telegram"]},
 {name:"Smartum Shop",image:smartum,phone:smartumPhone,url:"https://smartumshop.com",ua:"Інтернет-магазин.",en:"Online store.",tech:["Horoshop","E-commerce"]},
 {name:"Охолодження / Cooling",image:cooling,phone:coolingPhone,url:"https://oholodgenia.shop",ua:"Продуктовий лендинг портативного вентилятора з формою замовлення.",en:"Product landing page for a portable fan with an order form.",tech:["Custom HTML/CSS/JS","Landing page"]},
 {name:"YAKIV.BUD.REM",url:"https://yakiv-bud-rem.com.ua",image:yakiv,phone:yakivPhone,ua:"Сайт будівельної компанії з каталогом послуг, галереєю робіт і формою заявки.",en:"Construction company website with services, project galleries and an inquiry form.",tech:["Custom HTML/CSS/JS","Business website"]},
 {name:"Neurocalligraphy",image:neuro,phone:neuroPhone,url:"https://neurocalligraphy.com.ua",ua:"Освітній вебпроєкт.",en:"Educational website.",tech:["Weblium","Landing page"]},
 {name:"UGC Creator",image:ugc,phone:ugcPhone,ua:"Персональний сайт-портфоліо.",en:"Personal portfolio website.",tech:["Framer","Portfolio"]},
 {name:"Формула стрункості / Formula Strunkosti",image:formula,phone:formulaPhone,url:"https://formulastrunkosti.com.ua",ua:"Вебпроєкт у сфері краси та здоров’я.",en:"Beauty and wellness website.",tech:["Horoshop","E-commerce"]}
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
 <ProjectCover image={p.image} phone={p.phone} alt={p.name}/><div className="py-5 flex flex-col flex-1"><h3 className="font-display font-semibold text-xl md:text-2xl mb-2">{p.name}</h3><p className="text-muted-foreground mb-5 flex-1">{ua?p.ua:p.en}</p><div className="flex flex-wrap gap-4 mb-4">{p.tech.map(t=><span key={t} className="text-xs text-muted-foreground">{t}</span>)}</div>{p.url&&<a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary-glow text-sm font-medium hover:underline">{ua?"Переглянути сайт":"Visit website"}<ArrowUpRight size={16}/></a>}</div>
 </article>)}</div></div></section>;
};
