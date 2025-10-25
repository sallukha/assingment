 import { useState } from "react";
import { FaArrowRight, FaArrowLeft } from "react-icons/fa";
import img from "../assets/img.png.png";

const Hero: React.FC = () => {
  const [images, setImages] = useState<string[]>([img, img, img]);

  const handleAddImage = () => {
    setImages([...images, img]);
  };

  return (
    <div
      className="
        w-full max-w-[1500px] md:h-[700px] mx-auto mt-10 p-0
        bg-gray-800 rounded-xl shadow-2xl relative
        overflow-hidden
        dark-container-scroll-style
        h-[600px]
      "
      style={{ backgroundColor: "#2c2c2e" }}
    >
    
      <nav className="flex flex-wrap justify-around items-center p-6 md:p-10">
        <div className="mb-4 md:mb-0">
          <button className="w-[120px] sm:w-[149px] h-[50px] sm:h-[62px] rounded-[20px] opacity-100 bg-black text-white text-sm sm:text-base">
            Gallery
          </button>
        </div>

        <div className="mb-4 md:mb-0">
          <button
            onClick={handleAddImage}
            className="bg-gray-600 p-3 sm:p-5 rounded-full text-white font-bold hover:bg-gray-500 transition text-sm sm:text-base"
          >
            + ADD IMAGE
          </button>
        </div>

        <div className="flex gap-3 sm:gap-5">
          <div className="bg-gray-800 text-gray-400 rounded-full p-2 sm:p-3 cursor-pointer hover:bg-gray-700">
            <FaArrowLeft size={16} />
          </div>
          <div className="bg-gray-800 text-gray-400 rounded-full p-2 sm:p-3 cursor-pointer hover:bg-gray-700">
            <FaArrowRight size={16} />
          </div>
        </div>
      </nav>
      <div className="flex justify-center items-center flex-wrap gap-4 sm:gap-6 px-4 sm:px-10 py-6">
        {images.map((image: string, index: number) => (
          <div key={index}>
            <img
              src={image}
              alt={`image-${index}`}
              className="w-[200px] sm:w-[300px] md:w-[400px] h-[200px] sm:h-[300px] md:h-[400px] object-cover rounded-xl"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Hero;
