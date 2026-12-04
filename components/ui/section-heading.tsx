import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: "center" | "start";
  level?: "h1" | "h2";
  className?: string;
}

/* כותרת סקשן לעמודים הישנים: שורת הקשר קטנה, כותרת סריף, משפט. בלי קווים ובלי ריווח אותיות. */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "start",
  level = "h2",
  className,
}: SectionHeadingProps) {
  const Tag = level;
  return (
    <div className={cn("max-w-3xl", align === "center" ? "mx-auto text-center" : "text-start", className)}>
      <p className="text-sm text-muted-foreground">{eyebrow}</p>
      <Tag className="mt-3 font-display text-4xl leading-[1.15] text-balance text-foreground md:text-5xl">
        {title}
      </Tag>
      {subtitle && (
        <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
