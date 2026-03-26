// import React from 'react'
// import { useState } from 'react'
// import { useEffect } from 'react'

// const App = () => {
//    const [num, setnum] = useState(0)
//    const [num2, setnum2] = useState(100)
//   useEffect(function(){
//      console.log("UseEffect is running");
     
//   },[num])
//   // function random(){
//   //   const a = Math.random()
//   //   console.log(a); 
//   // }

//   // random();
//   return (
//     <div>
//       <h1> value of num is {num}</h1>
//       <h3>Value of num2 is{num2} </h3>
//       <button onClick={()=>{
//           setnum(num+1)
//           setnum2(num2+100)
//         console.log();
        
//       }}>Click</button>
//     </div>
//   )
// }

// export default App

import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';

const App = () => {
  const [a, seta] = useState(0)
  const [b, setb] = useState(0)
  function achange(){
    console.log("a ki value change ho gyi ha");
  }
  function bchnage(){
    console.log("b ki value change ho gyi ha");
  }

  useEffect( function(){
       console.log("UseEffect is running ....");
       
  },[a,b ])
  return (
    <div>
      <h1>A is {a}</h1>
      <h2>B is {b}</h2>
      <button
      onClick={()=>{
        seta(a+1)
      
      }}
      >Change A</button>
      <button
       onClick={()=>{
        setb(b-1)
       }}
      >
        
        Change B</button>
    </div>
  )
}

export default App
