const INK = '#0B1636'

/** The line-following robot. Drawn around 0,0 so it can sit on any path. */
export function RobotShape({ spin = false }: { spin?: boolean }) {
  return (
    <>
      <rect x="-27" y="-38" width="54" height="42" rx="12" fill="#fff" stroke={INK} strokeWidth="5" />
      <rect x="-15" y="-25" width="10" height="10" fill={INK} />
      <path d="M5 -25h5a5 5 0 0 1 0 10h-5z" fill={INK} />
      <path d="M-11 -9Q0 -2 11 -9" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M0 -38V-50" stroke={INK} strokeWidth="5" />
      <circle cx="0" cy="-54" r="6" fill="#FF931E" stroke={INK} strokeWidth="4" />
      {[-16, 16].map(x => (
        <g key={x}>
          <circle cx={x} cy="8" r="9" fill={INK} />
          {spin && (
            <g className="b-wh">
              <circle cx={x} cy="8" r="9" fill="none" />
              <path d={`M${x - 6} 8h12M${x} 2v12`} stroke="#fff" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}
        </g>
      ))}
    </>
  )
}

export function Robot({ width }: { width: number }) {
  return (
    <svg className="b-robot" width={width} height={Math.round(width * 1.4)} viewBox="-30 -64 60 84" aria-hidden="true">
      <RobotShape spin />
    </svg>
  )
}

type LineProps = { d: string; viewBox: string; width: number; stop: number; scale?: number; className: string }

/** Orange line that draws itself, with the robot driving along it to `stop` percent. */
export function RobotLine({ d, viewBox, width, stop, scale = 1, className }: LineProps) {
  return (
    <svg className={`b-line ${className}`} viewBox={viewBox} fill="none" aria-hidden="true">
      <path className="b-track" d={d} strokeWidth={width} pathLength={1} />
      <g className="b-bot" style={{ offsetPath: `path('${d}')`, offsetDistance: `${stop}%` }}>
        <g transform={`scale(${scale}) translate(0 -8)`}><RobotShape /></g>
      </g>
    </svg>
  )
}
