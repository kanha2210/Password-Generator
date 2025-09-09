import { useCallback, useEffect, useRef, useState } from 'react'
import React from 'react'

import './App.css'

function App() {
  
  const [password,setPassword]=useState("");
  const [length,setLength]=useState(6);
  const [numAllow,setNumAllow]=useState(false);
  const [charAllow,setCharAllow]=useState(false);

  let passwordRef= useRef(null);

  const passwordGenerator= useCallback(()=>{
    let pass="";
    let str="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if(numAllow) str+= "0123456789";
    if(charAllow) str+= "~!@#$%&?";

    for(let i=1; i<=length;i++){
      let strIndex= Math.floor(Math.random()*str.length+1);

      pass+=str.charAt(strIndex);
    }

    setPassword(pass);

  }, [length,numAllow,charAllow])

  const copyPass=()=>{
    window.navigator.clipboard.writeText(password);
    passwordRef.current?.select();
  }

  useEffect(()=>{
    passwordGenerator();
  }, [length, numAllow, charAllow, passwordGenerator])


  return (
    <>
    <div className='w-full max-w-md mx-auto shadow-md rounded-lg px-4 py-3 my-8 text-orange-500 bg-gray-700'>
      

    <h1 className='text-white text-center'>Password Generator</h1>
      <div className='flex shadow rounded-lg overflow-hidden mb-4'>
        

        <input type="text"
        value={password}
        className=' bg-white outline-none w-full py-1 px-3 '
        placeholder='password'
        readOnly
        ref={passwordRef}
        />
        <button className='outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'
        onClick={copyPass}
        >Copy</button>

      </div>

      <div className='flex text-sm gap-x-2'>
        <div className='flex items-center gap-x-1'>

          <input type="range"
        min={6}
        max={20}
        value={length}
        className='cursor-pointer'
        onChange={(e)=>{setLength(e.target.value)}}
        />
        <label >Range: {length}</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input type="checkbox" 
          defaultChecked={numAllow}
          onChange={()=>{
            setNumAllow((prev)=>!prev);
          }}

          />
          <label > Numbers</label>
        </div>

        <div className='flex items-center gap-x-1'>
          <input type="checkbox" 
          defaultChecked={charAllow}
          onChange={()=>{
            setCharAllow((prev)=>!prev);
          }}

          />
          <label > Characters</label>
        </div>

      </div>

    </div>
    </>
  )
}

export default App
