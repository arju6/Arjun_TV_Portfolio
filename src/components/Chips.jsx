export default function Chips({ items }) {
  return <ul className="chips">{items.map(item => <li key={item}>{item}</li>)}</ul>
}
