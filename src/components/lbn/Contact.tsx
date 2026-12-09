import { useLang } from "@/contexts/LangContext";
import { translations as T } from "@/i18n/translations";
import { useReveal } from "@/hooks/use-reveal";
import { ArrowRight, Mail, Send } from "lucide-react";
import { BusinessDetails } from "@/components/lbn/BusinessDetails";

export const Contact = () => {
  const { lang } = useLang();
  const ref = useReveal<HTMLDivElement>();
  return (
    <section id="contact" className="py-14 md:py-20" ref={ref}>
      <div className="container">
        <div className="reveal border-t border-border pt-10 md:pt-16">
          <div className="relative grid gap-12 lg:gap-24 lg:grid-cols-[1fr_1fr] lg:items-start">
            <div>
              <div className="font-mono uppercase tracking-widest text-xs text-primary-glow mb-5">{T.contact.tag[lang]}</div>
              <h2 className="font-display font-bold text-4xl md:text-5xl mb-5">{T.contact.title[lang]}</h2>
              <p className="text-lg md:text-xl text-muted-foreground mb-8">{T.contact.subtitle[lang]}</p>
              <div className="flex flex-col gap-3">
                <a href="mailto:lbnflow.info@gmail.com" className="inline-flex items-center gap-2 text-foreground/90 hover:text-primary-glow transition-colors">
                  <Mail size={18} />
                  lbnflow.info@gmail.com
                </a>
                <a href="https://t.me/lbn_flow" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-foreground/90 hover:text-primary-glow transition-colors">
                  <Send size={18} />
                  {T.contact.telegram[lang]}
                </a>
                <BusinessDetails />
              </div>
            </div>
            <form action="mailto:lbnflow.info@gmail.com" method="post" encType="text/plain" className="grid gap-7">
              <label className="grid gap-2 text-sm font-medium text-foreground/90">
                {T.contact.form.name[lang]}
                <input name="name" type="text" required autoComplete="name" className="min-h-12 bg-transparent border-0 border-b border-border px-0 text-base text-foreground outline-none transition-colors focus:border-primary" />
              </label>
              <label className="grid gap-2 text-sm font-medium text-foreground/90">
                {T.contact.form.email[lang]}
                <input name="email" type="email" required autoComplete="email" className="min-h-12 bg-transparent border-0 border-b border-border px-0 text-base text-foreground outline-none transition-colors focus:border-primary" />
              </label>
              <label className="grid gap-2 text-sm font-medium text-foreground/90">
                {T.contact.form.message[lang]}
                <textarea name="message" required rows={5} className="min-h-28 resize-y bg-transparent border-0 border-b border-border px-0 py-3 text-base text-foreground outline-none transition-colors focus:border-primary" />
              </label>
              <p className="text-xs text-muted-foreground">{lang === "ua" ? "Форма відкриває ваш поштовий застосунок; повідомлення потрібно надіслати в ньому. Не вводьте паролі або інші секрети." : "This form opens your email app; send the message there. Do not enter passwords or other secrets."}</p>
              <button type="submit" className="group justify-self-start inline-flex items-center gap-5 px-6 py-3 bg-primary text-primary-foreground font-semibold hover:opacity-90 transition-opacity">
                {lang === "ua" ? "Відкрити поштовий застосунок" : "Open email app"}
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
