import React from "react";

const Stats = () => {
  return (
    <div className=" mx-30 font-bold gap-4 text-center grid grid-cols-4 items-center justify-center">

      <div className="px-2 py-6 rounded-xl bg-white border ">
        <h2>12</h2>
        <p>Total Friends</p>
      </div>

      <div className="px-2 py-6 rounded-xl bg-gray  border bg-white">
        <h2>3</h2>
        <p>On Track</p>
      </div>

      <div className="px-2 py-6 rounded-xl bg-white border ">
        <h2>06</h2>
        <p>Need Attention</p>
      </div>

      <div className="px-2 py-6 rounded-xl bg-white border ">
        <h2>12</h2>
        <p>Interactions This Month</p>
      </div>


    </div>
  );
};

export default Stats;
