import React from "react";
import { MdDashboard } from "react-icons/md";
import { MdAccountCircle } from "react-icons/md";
import { MdContacts } from "react-icons/md";
import { MdLeaderboard } from "react-icons/md";
import { FaHandshake } from "react-icons/fa";
import { RiFeedbackFill } from "react-icons/ri";
import { FaAngleDown } from "react-icons/fa";

const LeftSide = () => {
  return (
    <div className=" h-screen border-2 rounded-sm mr-1 pt-5 ">
      <ul className=" font-medium md:text-[18px] space-y-5 ab">
        <li className=" flex items-center gap-2 px-4 py-2 hover:bg-amber-200 cursor-pointer ">
          <MdDashboard />
          Dashboard
        </li>
        <li className=" flex items-center justify-between gap-2 px-4 py-2 hover:bg-amber-200 cursor-pointer ">
          <div className=" flex items-center gap-2">
            <MdAccountCircle />
            Account
          </div>
          <FaAngleDown />
        </li>
        <li className=" flex items-center justify-between gap-2 px-4 py-2 hover:bg-amber-200 cursor-pointer ">
          <div className=" flex items-center gap-2">
            <MdContacts />
            Contact
          </div>

          <FaAngleDown />
        </li>
        <li className=" flex items-center justify-between gap-2 px-4 py-2 hover:bg-amber-200 cursor-pointer ">
          {" "}
          <div className=" flex items-center gap-2">
            <MdLeaderboard />
            Leads
          </div>
          <FaAngleDown />
        </li>
        <li className=" flex items-center justify-between gap-2 px-4 py-2 hover:bg-amber-200 cursor-pointer ">
          <div className=" flex items-center gap-2">
            <FaHandshake />
            Deals
          </div>

          <FaAngleDown className="" />
        </li>
        <li className=" flex items-center gap-2 px-4 py-2 hover:bg-amber-200 cursor-pointer ">
          <RiFeedbackFill />
          Feedback List
        </li>
      </ul>
    </div>
  );
};

export default LeftSide;
