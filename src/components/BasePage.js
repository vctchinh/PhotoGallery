import React from "react";
import { useNavigate } from "react-router-dom";

function BasePage(props) {
  const navigate = useNavigate();

  const handleHomeClick = () => {
    navigate("/");
  };
  return (
    <div
      className="bg-gray-950"
      style={{ fontFamily: "'Dancing Script', cursive" }}
    >
      <div className="w-full h-10 bg-gray-800 flex justify-start items-center sticky top-0 z-50 px-10">
        <button
          className="text-xl text-white font-bold px-4 text-shadow-wide-glow"
          onClick={handleHomeClick}
        >
          PHOTO GALLERY
        </button>
      </div>
      {props.children}
    </div>
  );
}

export default BasePage;
