import Navbar from "@/components/shared/Navbar/Navbar";
import React from "react";
import instagramimg from "@/assets/img/instagram.png";

const PublicLayout = ({ children }) => {
  return (
    <div>
      <Navbar />
      {children}
      <div className="bg-[#244d3f]  h-[350px]">

        <div className=" py-15">
          <h2 className=" text-center text-6xl font-bold text-white">Keenkeeper</h2>
          <p className="text-center text-gray-400 py-2">Your personal shelf of meaningful connections. Browse, tend, and nurture the relationships that matter most.</p>
          <p className="text-center font-bold text-white">Social Links</p>
        </div>
        <hr className="text-gray-500 mx-30" />
        <div className="mx-30 flex justify-between mt-10">
          <h2>© 2026 KeenKeeper. All rights reserved.</h2>
          <p className="space-x-4"><span> Privacy Policy </span>  <span> Terms of Service  </span> <span>Cookies</span></p>
        </div>

      </div>


    </div>
  );
};

export default PublicLayout;
