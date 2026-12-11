import { useLang } from "@/contexts/LangContext";

export const BusinessDetails = ({ compact = false }: { compact?: boolean }) => {
  const { lang } = useLang();
  return (
    <div className={compact ? "text-center text-xs text-muted-foreground" : "border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground"}>
      <p>Фізична особа-підприємець Любинецька Ірина Олександрівна</p>
      {!compact && <a className="inline-block mt-2 hover:text-primary-glow underline underline-offset-4" href={`${import.meta.env.BASE_URL}privacy/#${lang === "ua" ? "business-ua" : "business-en"}`}>{lang === "ua" ? "Офіційні реквізити" : "Registered business details"}</a>}
    </div>
  );
};
