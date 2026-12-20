export function SectionLabel({ index, label, className = '' }: { index: string; label: string; className?: string }) {
  return (
    <p className={`section-label ${className}`.trim()}>
      <span>{index}</span>
      <span aria-hidden="true">/</span>
      <span>{label}</span>
    </p>
  );
}
