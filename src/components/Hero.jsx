import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

("./images.png");
const Hero = () => {
  return (
    <div className="justify-center items-center">
      <h1 className="font-bold text-4xl py-5">
        🍃 GreenNest - Indoor Plant Care & Store
      </h1>
      {/* <img className="w-full h-[500px]" src="images.png" alt="" /> */}
      <Carousel
        showArrows={true}
        showStatus={false}
        showThumbs={false}
        infiniteLoop={true}
        autoPlay={true}
        interval={2000}
      >
        <div>
          <img src="images.png" alt="" />
          {/* <p className="legend">Legend 1</p> */}
        </div>
        <div>
          <img src="images.png" alt="" />
          {/* <p className="legend">Legend 1</p> */}
        </div>
      </Carousel>
    </div>
  );
};

export default Hero;
