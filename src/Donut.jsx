// const Donut = ({ img , indx}) => {
//   return (
//     <div className="relatives bg-white/80 rounded-3xl p-8 flex flex-col gap-4 item-center justify-center w-72">

//       {indx ==3 ? (
//         <div className="third h-38 w-52"></div>
//         ):(
//           <div
//         style={{ backgroundImage: `url(${img})` }}
//         className="h-38 w-52 bg-cover bg-center "
//       ></div>)} 
    
//       <div className="space-y-3 text-center">
//         <h1 className="font-bopld">Donut</h1>
//         <p className="text-sm leading-6 opacity-80">
//           Freshly baked every day using premium ingredients. Soft, flavorful,
//           and perfectly balanced, our donuts offer a clean, fresh taste that
//           feels homemade while meeting modern quality and freshness standards.
//         </p>
//       </div>
//     </div>
//   );
// };

// export default Donut;

const Donut = ({ img, indx, title, description }) => {
  return (
    <>
  
    <div className="relatives bg-white/80 rounded-3xl p-8 flex flex-col gap-4 item-center justify-center w-72">

      {indx == 3 ? (
        <div className="third h-38 w-48 ml-4"></div>
      ) : (
        <div
          style={{ backgroundImage: `url(${img})` }}
          className="h-38 w-52 bg-cover bg-center "
        ></div>
      )} 
    
      <div className="space-y-3 text-center">
        <h1 className="font-bold text-2xl">{title}</h1>
        <p className="text-sm leading-6 opacity-80 text-[16px]">
          {description}
        </p>
      </div>
    </div>
    </>
    
  );
};

export default Donut;

