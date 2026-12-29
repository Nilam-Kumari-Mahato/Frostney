
import { useState } from 'react';
import home from '../assets/home.png';

export default function Home() {
    const [isNight, setIsNight] = useState(false);

    return (
        <section
            className={`home ${isNight ? "night" : "day"}`}
        >
            <div className="snow-landscape">
                <img src={home} alt="Winter landscape" />
            </div>

            <div className='flex flex-row justify-end p-5'>
                <button
                    className="bg-black text-white py-2 px-4 rounded cursor-pointer "
                    onClick={() => setIsNight(!isNight)}
                >
                    {isNight ? "Switch to Day" : "Switch to Night"}
                </button>
            </div>
            

            <div className=" mt-50 font-sigmar text-8xl flex align-center justify-center">
                <h1>Frostney</h1>
            </div>
            
        </section>
    );
}
