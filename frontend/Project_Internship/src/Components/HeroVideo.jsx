import React from "react";
import video from "../assets/react-internship-image-3.png";

const HeroVideo = () => {
  return (
    <div className="w-full flex justify-center bg-white mt-6">
      <div className="max-w-7xl mx-auto px-6 md:px-10 w-full">
        <img
          src={video}
          alt="React Internship"
          className="w-full rounded-2xl object-cover shadow-sm"
        />
      </div>
    </div>
  );
};

export default HeroVideo;
