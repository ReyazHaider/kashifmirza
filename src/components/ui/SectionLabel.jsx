export function SectionLabel({ number, title, detail }) {
  return (
    <div className="section-label" data-reveal>
      <span>{number} / {title}</span>
      <span>{detail}</span>
    </div>
  );
}
