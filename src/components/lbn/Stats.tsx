import { useEffect, useRef, useState } from "react";
import { useLang } from "@/contexts/LangContext";
import { Globe, Layers, Handshake } from "lucide-react";

export const Stats = () => {
  const ref = useRef<HTMLElement>(null);
  const [progress,setProgress]=useState(1);
  useEffect(()=>{
    const el=ref.current;
    if(!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let frame=0;
    setProgress(0);
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting) return;
      observer.disconnect();
      const start=performance.now();
      const tick=(now:number)=>{
        const t=Math.min(1,(now-start)/1400);
        setProgress(1-Math.pow(1-t,3));
        if(t<1) frame=requestAnimationFrame(tick);
      };
      frame=requestAnimationFrame(tick);
    },{threshold:0.2});
    observer.observe(el);
    return ()=>{observer.disconnect();cancelAnimationFrame(frame);};
  },[]);
  const { lang } = useLang();
  const ua = lang === "ua";
  const stats = [["50+", ua ? "Реалізованих проєктів" : "Projects delivered"], ["5+", ua ? "Років досвіду" : "Years of experience"], ["5.0/5", ua ? "Оцінка клієнтів" : "Client rating"]];
  const benefits = [
    { Icon: Globe, title: ua ? "Міжнародні проєкти" : "International projects", desc: ua ? "Працюємо з бізнесом у різних країнах." : "We work with businesses across countries." },
    { Icon: Layers, title: "Full-cycle development", desc: ua ? "Від концепції до запуску та інтеграцій." : "From concept to launch and integrations." },
    { Icon: Handshake, title: ua ? "Довгострокова співпраця" : "Long-term partnerships", desc: ua ? "Клієнти повертаються до нас із новими проєктами." : "Clients return to us with new projects." }
  ];
  return (
    <section ref={ref} className="py-12 md:py-16">
      <div className="container">
        <div className="glass-strong rounded-xl overflow-hidden">
          <div className="grid grid-cols-3 gap-3 md:gap-8 p-5 md:p-10">
            {stats.map(([value,label]) => <div key={value} className="text-center"><div className="font-display font-bold text-2xl sm:text-4xl md:text-5xl text-primary-glow tabular-nums"><span aria-hidden="true">{value==="5.0/5"?(5*progress).toFixed(1)+"/5":Math.floor(parseInt(value,10)*progress)+"+"}</span><span className="sr-only">{value}</span></div><div className="text-xs sm:text-sm text-muted-foreground mt-2">{label}</div></div>)}
          </div>
          <div className="grid md:grid-cols-3 border-t border-border divide-y md:divide-y-0 md:divide-x divide-border">
            {benefits.map(({Icon,title,desc}) => <div key={title} className="flex gap-4 p-5 md:p-7"><Icon size={23} className="text-primary-glow shrink-0 mt-1" aria-hidden="true"/><div><h3 className="font-semibold text-base mb-1">{title}</h3><p className="text-sm text-muted-foreground">{desc}</p></div></div>)}
          </div>
        </div>
      </div>
    </section>
  );
};
