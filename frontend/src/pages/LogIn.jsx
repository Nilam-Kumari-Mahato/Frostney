import { useState } from 'react'

import home from '../assets/home.png'

export default function LogIn(){
    const [email , setEmail] = useState('')
    const [password , setPassword] = useState('')
    const[isNight , setIsNight] = useState(false)

    const handleLogin = async(e) => {
        e.preventDefault();

        try{
            const res = await fetch('http://localhost:8082/api/auth/signin' , {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            })

            const data = await res.text();

            if(!res.ok){
                throw new Error(data)
            }
            alert(data);
        }catch(error){
            console.error("Login error:", error);
            alert(error.message);
        }
    }

    return(
        <section className={`home ${isNight ? 'night' : 'day'}`} >
            <div className="snow-landscape">
                <img src={home} alt="Winter landscape" className="w-full h-full object-cover blur-md scale-105"/>
            </div>
        
        
            <div className="flex flex-col items-center justify-center gap-4 p-8 z-10 mt-5">
                <h2 className='font-sigmar text-6xl '>LogIn</h2>
                <p className='font-sansation text-xl'>Back to keeping your finances cool and collected.</p>
            </div>
        
            <div className={`${isNight? 'night' : 'day'} glass-card p-8 z-5 max-w-lg mx-auto mt-8 rounded-lg shadow-lg`}>
                <form 
                        onSubmit={handleLogin}
                        className='flex flex-col gap-4'>
                              
                            <label className="font-sansation text-lg">Email</label>
                            <input 
                            type='email'
                            className="glass-button h-10 max-w-lg bg-blue-50 text-gray-900  rounded-md p-2"
                            value={email}
                            onChange={(e) => {
                                console.log(email);
                                setEmail(e.target.value);
                            }}
                            />
        
                            <label className="font-sansation text-lg">Password</label>
                            <input 
                            type='password'
                            className="glass-button h-10 max-w-lg bg-blue-50 text-gray-900  rounded-md p-2"
                            value={password}
                            onChange={(e) => {
                                console.log(password);
                                setPassword(e.target.value);
                            }}
                            />
        
                            <div className='flex items-center justify-center'>
                                <button 
                                type='submit' 
                                className={`${isNight? 'night' : 'day'} h-10 w-40  text-white rounded-md p-2 font-sansation font-bold } cursor-pointer transition duration-300 hover:scale-105`}
                                >
                                    LogIn
                                </button>
                            </div>
                            
                        </form>
                    </div>
                </section>
    )
}