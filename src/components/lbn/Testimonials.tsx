import { useLang } from "@/contexts/LangContext";
import { translations as T } from "@/i18n/translations";
import { useReveal } from "@/hooks/use-reveal";
import { Star } from "lucide-react";

export const Testimonials = () => {
  const { lang } = useLang();
  const ref = useReveal<HTMLDivElement>();
  const items = T.testimonials.items[lang];
  return (
    <section className="py-24 md:py-32" ref={ref}>
      <div className="container">
        <div className="reveal max-w-3xl mb-12">
          <div className="inline-block px-4 py-1.5 rounded-full glass text-xs font-medium text-primary-glow mb-4">{T.testimonials.tag[lang]}</div>
          <h2 className="font-display font-bold text-4xl md:text-5xl">{T.testimonials.title[lang]}</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <blockquote key={i} className="reveal glass-strong rounded-xl p-6 flex flex-col">
              <div className="flex items-center gap-1 text-primary-glow mb-4" aria-label="5 out of 5">{Array.from({length:5},(_,n)=><Star key={n} size={15} fill="currentColor" aria-hidden="true"/>)}<span className="ml-2 text-sm font-medium">5.0</span></div>
              <p className="text-foreground/90 text-base leading-relaxed flex-1">"{item.q}"</p>
              <footer className="mt-6 pt-6 border-t border-border/60 text-sm text-muted-foreground">— {item.a}</footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
};