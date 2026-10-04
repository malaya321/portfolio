export default function SectionHeading({
  index,
  eyebrow,
  title,
}: {
  index: string;
  eyebrow: string;
  title: string;
}) {
  return (
    <div className="reveal mb-12">
      <p className="hud flex items-center gap-3">
        <span className="text-accent2">[ {index} ]</span>
        {eyebrow}
        <span className="h-px flex-1 bg-gradient-to-r from-white/25 to-transparent" />
      </p>
      <h2 className="mt-5 text-balance font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}
