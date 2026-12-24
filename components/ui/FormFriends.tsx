import { Robot } from '@/components/ui/Robot'
import RoverCar from '@/components/ui/RoverCar'

function Gear({ x, y, r, teeth, color, className }: { x: number; y: number; r: number; teeth: number; color: string; className: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
        {Array.from({ length: teeth }, (_, i) => (
          <rect key={i} x="-7" y={-r - 11} width="14" height="16" rx="3" fill={color} transform={`rotate(${(360 / teeth) * i})`} />
        ))}
        <circle r={r - 9} fill="none" stroke={color} strokeWidth="18" />
        <path d={`M0 ${-r + 10}V${r - 10}M${-r + 10} 0H${r - 10}`} stroke={color} strokeWidth="9" />
        <circle r="11" fill={color} />
        <circle r="4.5" fill="#fff" />
      </g>
    </g>
  )
}

/** Moving corners around the booking form. Place inside a `.b-formbox`, before the form. */
export function FormCorners() {
  return (
    <>
      <svg className="b-fun b-gears" viewBox="0 0 220 220" aria-hidden="true">
        <Gear x={128} y={132} r={62} teeth={12} color="#1D5CE3" className="b-gear" />
        <Gear x={48} y={52} r={38} teeth={8} color="#FF931E" className="b-gear b-gear-s" />
      </svg>
      <div className="b-fun b-peek" aria-hidden="true"><div><Robot width={64} /></div></div>
    </>
  )
}

/** The hero car on its own road, passing behind the form. */
export function FormRoad() {
  return <div className="b-fun b-formroad"><RoverCar /></div>
}
