import React from "react";
// import bannerImg from "@/assets/img/hero.png";
import Image from "next/image";

const Banner = () => {
  return (
    <div className="min-h-[80vh] text-center space-y-8 pt-[50px]">
      <h2 className="font-bold text-5xl">
        Friends to keep close in your life
      </h2>
      <p className="text-gray-400 max-w-[50%] mx-auto">
        Your personal shelf of meaningful connections. Browse, tend, and nurture the
        relationships that matter most.
      </p>
      <div className="flex justify-center gap-2">
        <button className="btn bg-[#244d3f] text-white "><span className="text-bold">+</span> Add a Friend</button>
      </div>
      {/* <Image src={bannerImg} className="mx-auto" alt="" /> */}
    </div>
  );
};

export default Banner;
