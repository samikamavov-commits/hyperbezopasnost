export function Marquee({ items }: { items: string[] }) {
  // duplicate for seamless loop
  const list = [...items, ...items];
  return (
    <div className="marquee" aria-label="Методологии и стандарты">
      <div className="marquee-track">
        {list.map((item, i) => (
          <span className="marquee-item" key={`${item}-${i}`} aria-hidden={i >= items.length ? true : undefined}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}
