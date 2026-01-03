import "./App.css";
import Donut from "./Donut";
import Navbar from "./Navbar";
import Offer from "./Offer"
import sprinkle from "./assets/sprinkle.png";
import heroDonate from "./assets/hero-donate.png";
import donut1 from "./assets/donut-1.png";
import donut2 from "./assets/donut-2.png";
import donut3 from "./assets/donut-3.png";
import donut4 from "./assets/donut-4.png";
import donut5 from "./assets/donut-5.png";
import donut6 from "./assets/donut-6.png";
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

      // flip animation configuration (rotate 360 degree in reverse, no easing, 1 second duration)...3
      const flipConfig = {
        rotate: -360,
        ease: "none",
        duration: 1,
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".section-1",
          start: "clamp (center center)",
          endTrigger: ".third",
          end: "clamp(center top)",
          scrub: 1,
          ease: "none",
        },
      });

      // first Flip animation: morph ".donut" to match the layout of ".second"....4
      tl.add(Flip.fit(".donut", secondState, flipConfig));

      // second flip animation: morph ".donut" to match the lay out ".third", with a delay of 0.5 seconds
      tl.add(Flip.fit(".donut", thirdState, flipConfig));
    });
  });
  return (
    <>
    <section>
      <Navbar/>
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
              className=" absolute top-1/2 left-1/12 -translate-y-1/2 h-76 w-76 second " /* bg-amber-200 */
            ></div>
          </div>
          <div className="flex-1/2 pr-30 space-y-4 mb-24">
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
      <section className="relative flex items-center justify-center h-screen p-20">
        <div className="grid grid-cols-3 gap-14 place-content-center">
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

      {/* offer */}
      <section>
        <Offer/>
      </section>
    </>
  );
};

export default App;
