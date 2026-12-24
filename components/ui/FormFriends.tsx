import { Robot } from '@/components/ui/Robot'
import RoverCar from '@/components/ui/RoverCar'

/** Robot peeking over the form's top-right corner. Place inside a `.b-formbox`, before the form. */
export function FormRobot() {
  return <div className="b-fun b-peek" aria-hidden="true"><div><Robot width={64} /></div></div>
}

/** The hero car on its own road, passing behind the form. */
export function FormRoad() {
  return <div className="b-fun b-formroad"><RoverCar /></div>
}
