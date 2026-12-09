import { useLang } from "@/contexts/LangContext";
import { translations as T } from "@/i18n/translations";
import logo from "@/assets/logo.png";
import { BusinessDetails } from "@/components/lbn/BusinessDetails";
import { Mail, Send, Instagram, Linkedin } from "lucide-react";


export const Footer = () => {
  const { lang } = useLang();
  return (
    <footer className="border-t border-border/60 py-8">
      <div className="container">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img src={logo} alt="LBN Flow" className="h-8 w-8" />
            <div>
              <div className="font-display font-bold">LBN Flow</div>
              <div className="text-xs text-muted-foreground">{T.footer.tagline[lang]}</div>
            </div>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-3">
            <a
  href="https://t.me/lbn_flow" target="_blank" rel="noopener noreferrer" aria-label="Telegram" className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-primary-glow transition">
  <Send size={16} />
</a>
            <a href="mailto:lbnflow.info@gmail.com" aria-label="Email" className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-primary-glow transition">
              <Mail size={16} />
            </a>
            <a href="https://www.instagram.com/lbnflow/" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-primary-glow transition"><Instagram size={16} /></a>
            <a href="https://www.threads.com/@lbnflow" target="_blank" rel="noopener noreferrer" aria-label="Threads" className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-primary-glow transition font-semibold">@</a>
            <a href="https://www.linkedin.com/in/iryna-liubynetska/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-primary-glow transition"><Linkedin size={16} /></a>
            <a href="https://www.behance.net/irinalbnflow" target="_blank" rel="noopener noreferrer" aria-label="Behance" className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-primary-glow transition font-semibold">Bē</a>
          </div>
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} LBN Flow. {T.footer.rights[lang]}
          </div>
        </div>
        <div className="mt-6 border-t border-border/60 pt-5"><BusinessDetails compact /></div>
        <nav aria-label={lang === "ua" ? "Правова інформація" : "Legal information"} className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <a className="hover:text-primary-glow" href={`${import.meta.env.BASE_URL}leadflow/`}>LBN LeadFlow</a>
          <a className="hover:text-primary-glow" href={`${import.meta.env.BASE_URL}privacy/`}>{lang === "ua" ? "Політика конфіденційності" : "Privacy policy"}</a>
          <a className="hover:text-primary-glow" href={`${import.meta.env.BASE_URL}data-deletion/`}>{lang === "ua" ? "Видалення даних" : "Data deletion"}</a>
        </nav>
      </div>
    </footer>
  );
};
