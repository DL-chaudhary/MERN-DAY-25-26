import React, { useEffect, useState } from 'react'
import Navbar from './Navbar'

function Contact() {
  const[number,setNumber]=useState(0)
  function Increase(){
    setNumber(number+1)
  }
  function Decrease(){
    setNumber(number-1)
  }

    useEffect(()=>{
    console.log("WELCOME TO CONTACT PAGES")
  },[])

  useEffect(()=>{
console.log("changing values")
  },[number])

useEffect(()=>{
  console.log("rate for performance")
})
  return (
    <>
    <Navbar/>
    <div className="h-full w-full  ml-80 mt-80">
    
    <h1>{number}</h1>
    <button className="bg-amber-500 w-3.5" onClick={Increase}>+</button>
     <button className="bg-green-500 min-w-3.5"onClick={Decrease}>-</button>
    </div></>
  )
}

export default Contact