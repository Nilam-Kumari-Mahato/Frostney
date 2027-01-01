import { useState } from 'react'
import { useNavigate } from "react-router-dom";
import home from '../assets/home.png'
import SignUp from './SignUp'
import ThemeToggle from './ThemeToggle'

export default function Home() {
  const [isNight, setIsNight] = useState(true)
  const navigate = useNavigate();

  return (
    <section className={`home ${isNight ? 'night' : 'day'}`}>
      <div className="snow-landscape">
        <img src={home} alt="Winter landscape" />
      </div>
      <div className='relative z-10 flex flex-row items-center justify-end gap-5 p-4 sm:p-6'>
        <div className="font-sansation text-m sm:text-sm flex flex-row items-center gap-2">
          <button 
          onClick={() => navigate("/LogIn")}
          className="text-offwhite transition cursor-pointer duration-300 hover:underline">
            Login
          </button>
          <span>/</span>
          <button
          onClick={() => navigate("/signup")}
           className="text-offwhite transition cursor-pointer duration-300 hover:underline"
          >
            Sign Up
          </button>
        </div>
        <div>
          <ThemeToggle isNight={isNight} setIsNight={setIsNight} />
        </div>
        
      </div>
      
      <div className="relative z-10 mt-24 flex flex-col items-center justify-center  text-5xl sm:text-8xl">
        <h1 className="font-sigmar">Frostney</h1>
        <p className="mt-4 text-lg sm:text-2xl font-sansation">Track your Expenses</p>
      </div>

      <div className="flex items-center justify-center z-10 mt-8 gap-5">
        <button className={`glass-button text-white font-bold py-2 px-4 rounded-full font-sansation`}>
          Get Started
        </button>
        <button className={`glass-button text-white font-bold py-2 px-4 rounded-full font-sansation`}>
          Add Expenses
        </button>
      </div>
    </section>
  )
}
