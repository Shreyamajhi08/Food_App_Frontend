import { useEffect, useState } from "react";
import hero from "../assets/hero.png";
import hero2 from "../assets/hero2.jpg";
import hero3 from "../assets/hero3.jpg";
import hero4 from "../assets/hero4.jpg";
import { AspectRatio } from "./ui/aspect-ratio";

const Hero = () => {
  const images = [hero, hero2, hero3, hero4];

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const updateImageIndex = () => {
    setCurrentImageIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1
    );
  };

  useEffect(() => {
    const interval = setInterval(updateImageIndex, 3000);
    return () => clearInterval(interval);
  }, [currentImageIndex]);

  return (
    <div>
      {/* <img
        src={images[currentImageIndex]}
        className="w-full h-full max-h-[600px] object-cover"
      /> */}
      <AspectRatio ratio={16/6} >
            <img src={images[currentImageIndex]} className=" relative w-full h-full max-h-[600px] object-cover -z-10"/>
        </AspectRatio>
    </div>
  );
};

export default Hero;
