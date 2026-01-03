import gsap from 'gsap';
import './App.css';
import { useRef } from 'react';
import {useGSAP} from '@gsap/react';
import greenDonate from "./assets/green-donut.png";

// function Offer() {

//   const elementRef  = useRef(null);
//   useGSAP(() => {
//   gsap.to('.box', {
//     x: 1000,

//     duration: 5,
//      delay: 2,
//      rotate: 720
//   })

  
// // useRef()
//   gsap.to(elementRef.current,  {
// x: 1100,
// y: 50,
// duration: 8,
// delay: 3,
// rotate: 400
//   })
// })


//   return (
//     <div className='mt-50'>
//     <img src={greenDonate} width={200} height={200} className='box'/>
//     {/* <div ref = {elementRef} className='data'></div> */}
//     </div>
//   )
// }



// export default Offer;


 function Gsap () {
  useGSAP(() => {
    gsap.to('.data', {
    x: 1000,
    y: 0,
    duration: 3,
    delay: 18,
    rotate: 720
})
  })
  return (
    <div className='mt-50 bg-red-400'>
        <img src={greenDonate} width={300} height={300} className='data'/>

      
    </div>
  )
}

export default Gsap;



