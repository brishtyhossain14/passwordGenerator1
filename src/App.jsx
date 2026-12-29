import { useCallback, useMemo, useState, useRef } from 'react'

const App = () => {
  const [length,setLength] = useState(8)
  const [numberAllowed,setNumberAllowed] = useState(false)
  const [charAllowed,setCharAllowed] = useState(false)
  const password = useMemo(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if(numberAllowed) str += "0123456789"
    if(charAllowed) str += "!@#$%^&*()_+}{[]~`"
    for (let i = 0; i < length; i++) {
      const randomValue = new Uint32Array(1)
      window.crypto.getRandomValues(randomValue)
      const char = randomValue[0] % str.length
      pass += str.charAt(char)
    }
    return pass
  }, [length, numberAllowed, charAllowed])

//use red
const copyPasswordToClipBoard = useCallback(()=>{
  passwordRef.current?.select()
  window.navigator.clipboard.writeText(password)
},[password])
const passwordRef = useRef(null)
  return (
    <>
<div className="w-full max-w-md bg-gray-800 mx-auto shadow-2xl rounded-lg py-5 px-4 my-8">
<h1 className='text-center text-white py-10 text-[33px]'>Password Generator</h1>
<div className="flex shadow rounded-lg mb-4 overflow-hidden">
  <input 
  className=' text-gray-800 font-bold outline-none bg-gray-500 w-full py-1 px-3'
  placeholder='Generate Your Password'
  readOnly
  ref={passwordRef}
  value={password}
   type="text" />
   <button onClick={copyPasswordToClipBoard} className='py-2 px-8 bg-blue-800 hover:bg-blue-500 text-white'>Copy</button>
</div>

<div className="flex text-sm gap-x-2">
  <div className="flex items-center gap-x-1"></div>
  <input 
  min={6}
  max={20}
  value ={length}
  className='cursor-pointer'
  onChange={(e)=>{setLength(e.target.value)}}
  type="range" />
  <label> Length:{length} </label>
<div className="flex items-center gap-x-1">
<input type="checkbox" onChange={()=>{setNumberAllowed((prev)=> !prev)}} />
  <label htmlFor='number'> Number </label>

</div>
<div className="flex items-center gap-x-1">
<input type="checkbox" onChange={()=>{setCharAllowed((prev)=> !prev)}} />
  <label htmlFor='char'> Char </label>

</div>
</div>
</div>
    </>
  )
}

export default App