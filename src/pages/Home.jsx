import React from "react";
import RightSight from "./RightSight";
import LeftSide from "./LeftSide";

const Home = () => {
  return (
    <div className="flex w-screen fixed">
      {/* LeftSide: hidden on small devices, visible with 20% on large devices */}
      <div className="hidden lg:block lg:w-[20%]">
        <LeftSide />
      </div>

      {/* RightSight: takes full width on mobile, 80% on large devices */}
      <div className="w-full lg:w-[80%]">
        <RightSight />
      </div>
    </div>
  );
};

export default Home;


// 05-08-2025  08:09 AM