export default function TickList({ items }: { items: string[] }) {
  return (
    <ul className="b-ticks">
      {items.map(item => (
        <li key={item}>
          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
            <path d="M4 11.5 9 16.5 18 6" stroke="var(--orange)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}
