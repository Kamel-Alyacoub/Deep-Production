import Section from "./Section";
import { Drone } from "../assets/index.js";
import { BackgroundCircles, BottomLine, Gradient } from "./design/Hero";
import { heroIcons } from "../constants";
import { ScrollParallax } from "react-just-parallax";
import { useRef } from "react";
import Loading from "./Loading.jsx";

const Deep = () => {
  const parallaxRef = useRef(null);
  return (
    <Section
      className="pt-[12rem] lg:pt-[12rem] -mt-[5.25rem]"
      crosses
      crossesOffset="lg:translate-y-[5.25rem]"
      customPaddings
      id="DeepProduction"
    >
      <div className="container relative" ref={parallaxRef}>
        <div className="relative z-1 max-w-[62rem] mx-auto text-center mb-[3.875rem] md:mb-20 lg:mb:[6.25rem]">
          <h1 className="h1 mb-6 text-color-1">
            Deep Production
            <span className=" flex flex-col relative text-n-1">
              Deep With Us!{" "}
            </span>
          </h1>
          <p className="body-1 tagline max-w-3xl mx-auto mb-6 text-n-1/50 lg:mb-8">
            Creative production company Based in Amman, Jordan. Looking to
            capture your dreams.
          </p>
        </div>
        <div className="relative max-w-[23rem] mx-auto md:max-w-5xl xl:mb-24">
          <div className="relative z-1 p-0.5 rounded-2xl bg-conic-gradient">
            <div className="relative bg-n-8 rounded-[1rem] ">
              <div className="h-[1.4rem] bg-n-10 rounded-t-[0.9rem]" />
              <div className="aspect-[33/40] rounded-b-[0.9rem] overflow-hidden md:aspect-[688/490] lg:aspect-[1024/490]">
                <img
                  src={Drone}
                  className="w-full scale-[1.7] translate-y-[-8%] md:scale-[1] md:-translate-y-[15%] lg:-translate-y-[24%]"
                  width={1024}
                  height={490}
                  alt="Drone"
                />
                <ScrollParallax isAbsolutelyPositioned>
                  <Loading className="absolute left-4 right-4 bottom-5 md:left-1/2 md:right-auto md:bottom-8 md:w-[31rem] md:-translate-x-1/2" />
                </ScrollParallax>
                <ScrollParallax isAbsolutelyPositioned>
                  <ul className="hidden absolute -left-[5.5rem] bottom-[7.5rem] px-1 py-1 bg-n-9/40 backdrop-blur border border-n-1/10 rounded-2xl xl:flex">
                    {heroIcons.map((icon, index) => (
                      <li className="p-5 " key={index}>
                        <img src={icon} width={24} height={25} alt={icon} />
                      </li>
                    ))}
                  </ul>
                </ScrollParallax>
              </div>
            </div>
            <Gradient />
          </div>
          <BackgroundCircles />
        </div>
        <h5 className="tagline mt-6 text-center text-n-1/50 ">
          Optimize Your Efforts with Advanced Production Techniques.
        </h5>
      </div>
      <BottomLine />
    </Section>
  );
};
export default Deep;
