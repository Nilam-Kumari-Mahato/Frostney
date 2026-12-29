import moon from '../assets/moon.png'
import sun from '../assets/sun.png'
import snowflake from '../assets/snowflake.png'
import snowfall from '../assets/snowfall.png'

const flakes = [
  { left: '12%', top: '19%', width: '25%' },
  { left: '8%', top: '58%', width: '16%' },
  { left: '27%', top: '64%', width: '17%' },
]

export default function ThemeToggle({ isNight, setIsNight }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isNight}
      aria-label="Night mode"
      onClick={() => setIsNight(prev => !prev)}
      className={`celestial-toggle relative isolate block shrink-0 overflow-hidden rounded-full cursor-pointer transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300 ${isNight ? 'is-night' : 'is-day'}`}
    >
      <span className="celestial-background absolute inset-0" aria-hidden="true" />
      <img src={snowfall} alt="" className="celestial-snow absolute inset-0 h-full w-full pointer-events-none" />
      <span className="flake-field absolute inset-0 pointer-events-none" aria-hidden="true">
        {flakes.map((flake, index) => (
          <img key={index} src={snowflake} alt="" className="absolute h-auto" style={flake} />
        ))}
      </span>
      <span className="celestial-disc absolute flex items-center justify-center rounded-full" aria-hidden="true">
        {isNight
          ? <img src={moon} alt="" className="celestial-icon h-[78%] w-[78%] object-contain" />
          : <img src={sun} alt="" className="celestial-icon h-[78%] w-[78%] object-contain" />}
      </span>
    </button>
  )
}
