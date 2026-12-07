export default function SectionHeading({ title, subtitle }) {
  return (
    <div className="text-center">
      {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
      <h2 className="mt-1 text-2xl font-semibold">{title}</h2>
    </div>
  );
}