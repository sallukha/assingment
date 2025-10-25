 import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  const menu = ["About Me", "Expression", "Recommended"];

  return (
    <div
      className="
        w-full max-w-[1500px] mx-auto mt-10
        bg-gray-800 rounded-xl shadow-2xl relative
        overflow-hidden
        dark-container-scroll-style
        h-[600px]
      "
      style={{ backgroundColor: '#2c2c2e' }}
    >
      <nav className="flex flex-wrap justify-center items-center bg-black text-white px-4 py-4 md:px-8 md:py-6 mx-2 mt-6 rounded-full">
        <ul className="flex flex-wrap justify-center space-x-4 md:space-x-16 lg:space-x-32 text-base md:text-2xl font-semibold">
          {menu.map((item, index) => (
            <li
              key={index}
              className="
                cursor-pointer 
                px-4 py-2 md:px-8 md:py-4
                rounded-full
                transition duration-300 
                hover:bg-[#2c2c2e]
                text-center
              "
            >
              <Link to={item.toLowerCase().replace(/\s/g, "")}>{item}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex justify-center items-center text-gray-500 px-4 md:px-20 text-center h-auto py-6">
        <p className="leading-relaxed max-w-6xl text-base md:text-4xl">
          Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now.
          I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years with my wife Tiffany
          and my 4-year-old twin daughters — Emma and Ella. Both of them are just starting school, so my calendar is usually
          blocked between 9–10 AM. This is a...
        </p>
      </div>
    </div>
  );
};

export default Navbar;
