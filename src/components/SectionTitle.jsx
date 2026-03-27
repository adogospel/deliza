export default function SectionTitle({ badge, title, text, align = "center" }) {
  const alignment = align === "left" ? "text-left items-start" : "text-center items-center";

  return (
    <div className={`mx-auto flex max-w-2xl flex-col gap-3 ${alignment}`}>
      <span className="inline-flex w-fit rounded-full border border-deliza-line bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-deliza-wine shadow-soft">
        {badge}
      </span>

      <h2 className="text-3xl font-bold leading-tight text-deliza-text md:text-4xl">
        {title}
      </h2>

      <p className="text-base leading-7 text-deliza-soft md:text-lg">{text}</p>
    </div>
  );
}