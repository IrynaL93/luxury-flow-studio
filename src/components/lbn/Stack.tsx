import { useLang } from "@/contexts/LangContext";
import { translations as T } from "@/i18n/translations";
const groups=[
 {ua:"Веброзробка",en:"Web development",items:["WordPress","Framer","Weblium","Webflow","Shopify","Horoshop","Elementor","HTML / CSS / JS","React","Nicepage"]},
 {ua:"CRM та продажі",en:"CRM & sales",items:["KeyCRM","Kommo / AmoCRM","SalesDrive","HubSpot","Pipedrive"]},
 {ua:"Автоматизація та інтеграції",en:"Automation & integrations",items:["Make","Zapier","n8n","Telegram API","Google Workspace","Stripe"]},
 {ua:"Аналітика та маркетинг",en:"Analytics & marketing",items:["GA4","Google Tag Manager","Meta Pixel","Meta Ads"]}
];
export const Stack=()=>{
 const {lang}=useLang();const ua=lang==="ua";
 return <section id="stack" className="py-14 md:py-20"><div className="container"><div className="border-t border-border pt-8 grid lg:grid-cols-[1fr_1.5fr] gap-8 lg:gap-20">
 <div><p className="font-mono text-xs uppercase tracking-widest text-primary-glow mb-4">{T.stack.tag[lang]}</p><h2 className="font-display font-bold text-4xl md:text-5xl mb-5">{T.stack.title[lang]}</h2><p className="text-muted-foreground max-w-sm">{ua?"Підбираємо інструменти під завдання бізнесу, а не навпаки.":"We choose tools to fit your business, not the other way around."}</p></div>
 <div>{groups.map((g,i)=><div key={g.en} className="grid grid-cols-[30px_1fr] gap-4 py-5 border-b border-border first:pt-0"><span className="font-mono text-xs text-primary-glow pt-1">{String(i+1).padStart(2,"0")}</span><div><h3 className="font-semibold text-lg mb-3">{ua?g.ua:g.en}</h3><p className="text-muted-foreground leading-relaxed">{g.items.join(" / ")}</p></div></div>)}</div>
 </div></div></section>;
};