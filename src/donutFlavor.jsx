import React from "react";
import flavorDonut from "./assets/flavor-donut.png";

const donutFlavor = () => {
  return (
    <>
      <section class="text-gray-600 body-font">
        <div class="container px-4 py-4 mx-auto flex flex-wrap flex-col mt-70">
          <div className=" absolute  h-45 w-65 ml-50 forth "></div>
          <div>
            <img
              class="xl:w-1/2 h-45 lg:w-1/3 md:w-1/2 w-2/3 block  ml-96 mb-10 object-cover object-center rounded"
              alt="hero"
              src={flavorDonut}
            />
          </div>

          <div class="flex flex-col text-center w-full">
            <h1 class="text-6xl font-medium  mb-4 text-[#73403c]">
              Pure Chocolate Bliss for Chocolate Lovers
            </h1>
            <p class="lg:w-2/3 text-[20px] mt-4 mx-auto leading-relaxed  text-[#73403c] opacity-80">
              Calling all chocolate lovers! Our newly launched
              chocolate-flavored donut is made just for you. Rich, indulgent,
              and crafted with premium cocoa, it delivers an intense chocolate
              taste in every bite. Soft, freshly baked, and perfectly balanced,
              this donut feels homemade while offering top-quality flavor. If
              you truly love chocolate, this is the treat you’ve been waiting
              for...❤
            </p>
          </div>
        </div>
      </section>
    </>
  );
};

export default donutFlavor;
