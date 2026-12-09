import { useLang } from "@/contexts/LangContext";

export const BusinessDetails = ({ compact = false }: { compact?: boolean }) => {
  const { lang } = useLang();
  const ua = lang === "ua";
  return (
    <div className={compact ? "text-xs leading-relaxed text-muted-foreground" : "border-t border-border pt-5 text-sm leading-relaxed text-muted-foreground"}>
      <p className="mb-2 font-medium text-foreground">{ua ? "Офіційні реквізити" : "Registered business details"}</p>
      <p className="font-medium text-foreground">ФОП Любинецька Ірина Олександрівна</p>
      {!ua && <p>Ukrainian sole proprietor, operating as LBN Flow</p>}
      <address className="not-italic mt-1">
        {ua ? "Україна, Кіровоградська область, Кропивницький район, с. Сонячне, вул. Вишнева, буд. 19, 27652" : "19 Vyshneva Street, Soniachne village, Kropyvnytskyi district, Kirovohrad region, 27652, Ukraine"}
        <br />
        <a href="tel:+380505389713" className="hover:text-primary-glow">+380505389713</a>
        <br />
        <a href="mailto:irina.lubinetskaya@gmail.com" className="break-all hover:text-primary-glow">irina.lubinetskaya@gmail.com</a>
      </address>
    </div>
  );
};
