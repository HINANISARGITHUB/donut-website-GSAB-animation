import "./App.css";
import Donut from "./Donut";
import Navbar from "./Navbar";
import Footer from "./footer";
import sprinkle from "./assets/sprinkle.png";
import heroDonate from "./assets/hero-donate.png";
import donut1 from "./assets/donut-1.png";
import donut2 from "./assets/donut-2.png";
import donut3 from "./assets/donut-3.png";
import donut4 from "./assets/donut-4.png";
import donut5 from "./assets/donut-5.png";
import donut6 from "./assets/donut-6.png";
import flavorDonut from "./assets/flavor-donut.png";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/dist/Flip";

const App = () => {
  useGSAP(() => {
    gsap.registerPlugin(ScrollTrigger, Flip);
    // create a scoped GASP context to cleans up animations when component unmounts  ...1
    gsap.context(() => {
      //  capture the state of the ".second" and ".third" elements before the animation starts...2
      const secondState = Flip.getState(".second");
      const thirdState = Flip.getState(".third");
      const forthState = Flip.getState(".forth");
      const fifthState = Flip.getState(".fifth");

      // flip animation configuration (rotate 360 degree in reverse, no easing, 1 second duration)...3
      const flipConfig = {
        rotate: 360,
        ease: "none",
        duration: 1,
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".section-1",
          start: "clamp (center center)",
          endTrigger: ".fifth",
          end: "clamp(center top)",
          scrub: true,
          ease: "none",
        },
      });

      //////////////////////////////////////////////////////

      ///////////////////////////////////////////////////////

      // first Flip animation: morph ".donut" to match the layout of ".second"....4
      tl.add(Flip.fit(".donut", secondState, flipConfig));

      // second flip animation: morph ".donut" to match the lay out ".third", with a delay of 0.5 seconds
      tl.add(Flip.fit(".donut", thirdState, flipConfig));

      ////////////////////////////////////////////////
      tl.add(Flip.fit(".donut", forthState, flipConfig));

      //////////////////////////////////////////////////

      tl.add(Flip.fit(".donut", fifthState, flipConfig));

      // optional for all rotation with 4 classes

      gsap.to(".donut", {
        rotate: "+=560", // 4 full rotations for smooth effect
        ease: "none",
        scrollTrigger: {
          trigger: ".section-1",
          start: "top top",
          end: "bottom+=3000 top", // adjust scroll length for smoothness
          scrub: true, // links rotation to scroll
        },
      });

      //////////////////////////////
    });
  });
  return (
    <>
      <section>
        <Navbar />
      </section>
      <section className="relatives h-screen section-1 mt-16">
        <div
          style={{ backgroundImage: `url(${sprinkle})` }}
          className="absolute top-14 left-1/3 bg-no-repeat w-full h-full"
        ></div>
        <div className=" flex justify-center items-center h-full">
          <div className="text-white flex text-[10rem] uppercase tracking-widest">
            <h1>DOU</h1>
            <h1 className="z-50">nts</h1>
          </div>
          <div
            style={{ backgroundImage: `url(${heroDonate})` }}
            className="donut absolute bg-cover bg-center h-80 w-80 -translate-x-10 z-30"
          ></div>
        </div>
      </section>

      {/* 2nd */}
      <section className="h-screen relative">
        <div className="h-full flex items-center justify-center">
          <div className="flex-1/2">
            <div
              className=" absolute top-1/2 left-1/12 -translate-y-1/2 h-85 w-85 second" /* bg-amber-200 */
            ></div>
          </div>
          <div className="flex-1/2 pr-30 space-y-4 mb-34">
            <h2 className="text-6xl font-bold">
              Where Every Bite is Worth <br />
              the Calories
            </h2>
            <p className="leading-7 opacity-60 mt-6 text-[20px] [word-spacing:0.2rem]">
              Our donuts are crafted with high-quality ingredients to deliver
              great taste without unnecessary calories. Light, balanced, and
              satisfying, they contain healthy fats that support the body. A
              smarter, modern treat designed for people who care about flavor,
              quality, and a healthier lifestyle—perfect for a professional,
              wellness-focused brand.
            </p>
          </div>
        </div>
      </section>

      {/* 3rd */}

      {/* <section className="relative flex items-center justify-center h-screen p-20 bg-amber-200">
      <div className="grid grid-cols-3 gap-14 place-content-center">  */}

      <section className="relative flex items-center  justify-center h-screen p-2">
        <div className="grid grid-cols-3 gap-14 place-content-center">
          {/* Heading – full width */}
          <h1 className="col-span-3 text-7xl font-bold text-center mt-8 ">
            Popular <span className="ml-2">Product</span>
          </h1>

          {/* <Donut img={donut1} indx="1" /> */}
          {/* <Donut img={donut2} indx="2" /> */}
          {/* <Donut img={donut3} indx="3" />
          <Donut img={donut4} indx="4" />
          <Donut img={donut5} indx="5" />
          <Donut img={donut6} indx="6" /> */}
          <Donut
            img={donut1}
            indx={1}
            title="choclate Fudge"
            description="chocolate fudge donut made with premium ingredients. Soft, indulgent, and perfectly balanced, it delivers a decadent chocolate taste that feels homemade while maintaining high quality and freshness.."
          />
          <Donut
            img={donut2}
            indx={2}
            title="Chocolate & Strawberry"
            description="Rich chocolate and fresh strawberry combine perfectly in this donut. Soft, flavorful, and balanced, it delivers a delightful taste that feels homemade while keeping premium quality and freshness."
          />

          <Donut
            img={donut3}
            indx={3}
            width={10}
            height={10}
            className="justify-center"
            title="Chocolate Sprinkle"
            description="Soft chocolate donut topped with colorful sprinkles. Flavorful, perfectly balanced, and freshly baked, it offers a fun, delicious taste that feels homemade while maintaining premium quality and freshness."
          />

          <Donut
            img={donut4}
            indx={4}
            title="Rose Blueberry"
            description="Delicate rose and fresh blueberries blend perfectly in this soft donut. Light, flavorful, and balanced, it delivers a unique, fresh taste that feels homemade while keeping premium quality and freshness."
          />

          <Donut
            img={donut5}
            indx={5}
            title="Raspberry Sprinkle"
            description="Fresh raspberries are paired with a soft, flavorful donut. Light, perfectly balanced, and freshly baked, it offers a vibrant, homemade taste while maintaining premium quality and freshness."
          />
          <Donut
            img={donut6}
            indx={6}
            title="Vanilla & Mango"
            description="Smooth vanilla and juicy mango come together in this soft, flavorful donut. Light, perfectly balanced, and freshly baked, it delivers a fresh, homemade taste with premium quality and freshness"
          />
        </div>
      </section>

      {/* 4th*/}
      <section className="text-gray-600 body-font">
        <div className="container px-4 py-4 mx-auto flex flex-wrap flex-col mt-70">
          <div className=" absolute  h-48 w-60 ml-52 forth"></div>
          <div>
            <img
              className="xl:w-1/2 h-45 lg:w-1/3 md:w-1/2 w-2/3 block  ml-96 mb-10 object-cover object-center rounded"
              alt="hero"
              src={flavorDonut}
            />
          </div>

          <div className="flex flex-col text-center w-full">
            <h1 className="text-6xl font-medium  mb-4 text-[#73403c]">
              Pure Chocolate Bliss for Chocolate Lovers
            </h1>
            <p className="lg:w-2/3 text-[20px] mt-4 mx-auto leading-relaxed  text-[#73403c] opacity-80">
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

      <Footer />
    </>
  );
};

export default App;
