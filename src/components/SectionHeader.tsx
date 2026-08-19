export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  accent,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  accent?: string;
}) {
  const a = align === "center" ? "text-center mx-auto" : "";
  return (
    <div className={`max-w-2xl ${a}`}>
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary mb-3">{eyebrow}</p>
      )}
      <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-foreground" style={{ lineHeight: "1.05" }}>
        {title}
        {accent && <> <span className="italic font-normal text-gradient">{accent}</span></>}
      </h2>
      {description && (
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{description}</p>
      )}
    </div>
  );
}