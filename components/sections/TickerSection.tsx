const items = ['Robotics','Artificial Intelligence','Python Coding','Electronics','Drones','Mechatronics','IoT','Leadership','Tech Designing','Problem Solving']

export default function TickerSection() {
  const list = (hidden: boolean) => <ul aria-hidden={hidden || undefined}>{items.map(i => <li key={i}>{i}</li>)}</ul>
  return <div className="b-ticker"><div>{list(false)}{list(true)}</div></div>
}
