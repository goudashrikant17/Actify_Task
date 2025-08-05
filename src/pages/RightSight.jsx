import React from "react";
import { FaList } from "react-icons/fa";
import { IoMdCreate } from "react-icons/io";


import DetailsList from "../OwnComponents/DetailsList";
import { useNavigate } from "react-router-dom";

const RightSight = () => {
  const navigate = useNavigate();

  
  return (
    <div className=" h-screen w-full flex flex-col gap-2 mt-2 ">
      <div className=" bg-amber-200 py-0.5 w-fit px-1 flex rounded-sm">
        <button className="flex items-center gap-2 font-bold  py-0.5 px-2 border bg-white rounded-sm">
          {" "}
          <FaList className=" " />
          Contact
        </button>
        <button
          className=" flex items-center py-0.5 px-2 border"
          onClick={() => navigate("/create")}
        >
          <IoMdCreate />
          Create
        </button>
      </div>

      <DetailsList />
    </div>
  );
};

export default RightSight;

