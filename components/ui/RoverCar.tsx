const wheels = [30, 76, 122]

/** Six-wheel robot car that drives along the road at the bottom of the hero. Styles: "Hero car" in site.css. */
export default function RoverCar() {
  return (
    <div className="b-road" aria-hidden="true">
      <div className="b-run">
        <svg className="b-car" viewBox="0 0 160 112" fill="none">
          <g className="b-car-body">
            {/* chassis */}
            <path d="M30 78 44 62H112L122 78" stroke="#0B1636" strokeWidth="6" strokeLinejoin="round" />
            <rect x="28" y="54" width="100" height="16" rx="5" fill="#FFB800" stroke="#0B1636" strokeWidth="4" />
            {[42, 58, 74, 90].map(x => <circle key={x} cx={x} cy="62" r="2.6" fill="#0B1636" />)}
            {/* circuit board */}
            <path d="M42 54V40M84 54V40" stroke="#7C3AED" strokeWidth="5" />
            <rect x="34" y="34" width="58" height="9" rx="2.5" fill="#0B1636" />
            <circle className="b-car-led" cx="42" cy="29" r="4" fill="#FF931E" />
            {/* sensor head */}
            <g className="b-car-head">
              <path d="M114 54V32" stroke="#0B1636" strokeWidth="7" />
              <rect x="94" y="8" width="42" height="25" rx="7" fill="#FFB800" stroke="#0B1636" strokeWidth="4" />
              <circle cx="107" cy="20.5" r="6.5" fill="#fff" stroke="#0B1636" strokeWidth="3.5" />
              <circle cx="124" cy="20.5" r="6.5" fill="#fff" stroke="#0B1636" strokeWidth="3.5" />
              <circle cx="109" cy="20.5" r="2.6" fill="#0B1636" />
              <circle cx="126" cy="20.5" r="2.6" fill="#0B1636" />
              <g className="b-car-wave" stroke="#1D5CE3" strokeWidth="4" strokeLinecap="round">
                <path d="M143 13q5 7.500 0 15" />
                <path d="M151 7q9 13.500 0 27" />
              </g>
            </g>
          </g>
          {wheels.map(x => (
            <g key={x} className="b-car-wheel">
              <circle cx={x} cy="92" r="17" fill="#0B1636" />
              <circle cx={x} cy="92" r="9" fill="#fff" />
              <path d={`M${x - 9} 92h18M${x} 83v18`} stroke="#0B1636" strokeWidth="3" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  )
}
