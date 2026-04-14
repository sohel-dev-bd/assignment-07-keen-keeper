import Link from "next/link";
import notfoundImg from "@/assets/img/error-404.png";
import React from "react";

const NotFoundPage = () => {
  return (
    <div className="h-screen bg-purple-100 flex flex-col items-center justify-center font-bold text-5xl text-black">

    <img src={notfoundImg} alt="" />

      This page is not found!
      <Link href={"/"}>
        <button className="btn btn-primary">Back to Home</button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
