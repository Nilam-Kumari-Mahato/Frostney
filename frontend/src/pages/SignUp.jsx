import { useState,useEffect, use } from 'react'
import home from '../assets/home.png'

export default function SignUp(){
    const [ userName , setUserName ] = useState('');
    const [ email , setEmail ] = useState('');
    const [ password , setPassword ] = useState('');
    const [isNight, setIsNight] = useState(true)


    return (
        <section className={`home ${isNight ? 'night' : 'day'}`}>
            <div className="snow-landscape">
                <img src={home} alt="Winter landscape" />
            </div>


            <div className="flex flex-col items-center justify-center gap-4 p-8 z-10 mt-5">
                <h2 className='font-sigmar text-6xl '>Sign Up</h2>
                <p className='font-sansation text-xl'>Freeze the chaos. Flow towards financial clarity.</p>
            </div>

            <div className={`${isNight? 'night' : 'day'} glass-card p-8 z-5`}>
                <form className='flex flex-col gap-4'>
                    <label>Name</label>
                    <input 
                    type='text'
                    value={userName}
                    onChange={(e) => {
                        console.log(userName);
                        setUserName(e.target.value);
                    }}
                    />
                </form>
            </div>
        </section>
    )
}