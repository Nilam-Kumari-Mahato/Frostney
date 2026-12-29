import { useState } from 'react'
import home from '../assets/home.png'
import ThemeToggle from './ThemeToggle'

export default function Home() {
  const [isNight, setIsNight] = useState(true)

  return (
    <section className={`home ${isNight ? 'night' : 'day'}`}>
      <div className="snow-landscape">
        <img src={home} alt="Winter landscape" />
      </div>
      <div className="relative z-10 flex justify-end p-4 sm:p-6">
        <ThemeToggle isNight={isNight} setIsNight={setIsNight} />
      </div>
      <div className="relative z-10 mt-24 flex justify-center font-sigmar text-5xl sm:text-8xl">
        <h1>Frostney</h1>
      </div>
    </section>
  )
}
