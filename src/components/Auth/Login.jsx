import React, { useState } from 'react'

const Login = ({handleLogin}) => {


    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

 


    const submitHandler = (e) =>{
        e.preventDefault();
        // console.log("email is", email);
        // console.log("password is", password);
        handleLogin(email, password);

        setEmail("");
        setPassword("");
    }
  return (
    <div className='flex h-screen w-screen items-center justify-center'>    
        <div className='border-2 rounded-xl border-emerald-600 p-20'>
            <form 
            onSubmit={(e)=>{
                submitHandler(e)
            }}
             className='flex flex-col items-center justify-center'>
                <input 
                value={email}
                onChange={(e)=>{
                    setEmail(e.target.value);
                }}
                required className=' outline-none bg-transparent border-2 border-emerald-600 rounded-full placeholder:text-gray-400 py-2 text-lg px-6' type="email" placeholder='Enter your email'
                />
                <input
                value={password}
                onChange={(e)=>{
                    setPassword(e.target.value);
                }}
                 required className=' outline-none bg-transparent border-2 border-emerald-600 rounded-full placeholder:text-gray-400 py-2 text-lg px-6 mt-5' type ="password" placeholder='Enter password'
                 />
               <button className="
  mt-7 
  outline-none 
  font-semibold 
  bg-emerald-600 
  hover:border-emerald-700 
  border-2 
  rounded-full 
  placeholder:text-gray-400 
  py-2 
  text-lg 
  px-8 
  w-full
">
  Log in
</button>

            </form>
        </div>

    </div>
  )
}

export default Login