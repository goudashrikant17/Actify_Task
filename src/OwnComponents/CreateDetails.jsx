import React from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { addEmployee } from "./employeeSlice";
import { useNavigate } from "react-router-dom";

const CreateDetails = () => {
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    dispatch(addEmployee(data));
    console.log("Form Data:", data);
    reset();
  };


  const navigate = useNavigate()

  return (
    <div className=" w-full mx-auto mt-10 px-4">
      <h2 className="text-2xl font-bold text-center mb-6">
        Employee Registration
      </h2>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 shadow-lg rounded-lg space-y-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Contact Owner */}
          <div>
            <label className="font-semibold block mb-1">Contact Owner</label>
            <input
              type="text"
              {...register("contactOwner", {
                required: "Contact Owner is required",
              })}
              placeholder="Owner Name"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.contactOwner && (
              <p className="text-sm text-red-600 mt-1">
                {errors.contactOwner.message}
              </p>
            )}
          </div>

          {/* Account Name */}
          <div>
            <label className="font-semibold block mb-1">Account Name</label>
            <input
              type="text"
              {...register("accountName", {
                required: "Account Name is required",
              })}
              placeholder="Account Name"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.accountName && (
              <p className="text-sm text-red-600 mt-1">
                {errors.accountName.message}
              </p>
            )}
          </div>

          {/* Name */}
          <div>
            <label className="font-semibold block mb-1">Name</label>
            <input
              type="text"
              {...register("fullName", { required: "Name is required" })}
              placeholder="Full Name"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.fullName && (
              <p className="text-sm text-red-600 mt-1">
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="font-semibold block mb-1">Email</label>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              placeholder="john@example.com"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.email && (
              <p className="text-sm text-red-600 mt-1">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label className="font-semibold block mb-1">Phone</label>
            <input
              type="number"
              {...register("phone", { required: "Phone is required" })}
              placeholder="1234567890"
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.phone && (
              <p className="text-sm text-red-600 mt-1">
                {errors.phone.message}
              </p>
            )}
          </div>

          {/* Created Date */}
          <div>
            <label className="font-semibold block mb-1">Created Date</label>
            <input
              type="date"
              {...register("createdDate", {
                required: "Created Date is required",
              })}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.createdDate && (
              <p className="text-sm text-red-600 mt-1">
                {errors.createdDate.message}
              </p>
            )}
          </div>

          {/* Contact Log */}
          <div>
            <label className="font-semibold block mb-1">Contact Log</label>
            <input
              type="date"
              {...register("contactLog", {
                required: "Contact Log Date is required",
              })}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.contactLog && (
              <p className="text-sm text-red-600 mt-1">
                {errors.contactLog.message}
              </p>
            )}
          </div>
          <div>
            <label className="font-semibold block mb-1">Contact Source</label>
            <input
              type="text"
              {...register("contactSource", {
                required: "Contact Log Date is required",
              })}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.contactLog && (
              <p className="text-sm text-red-600 mt-1">
                {errors.contactLog.message}
              </p>
            )}
          </div>
          <div>
            <label className="font-semibold block mb-1">Contact Status</label>
            <input
              type="text"
              {...register("contactStatus", {
                required: "Contact Log Date is required",
              })}
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            {errors.contactLog && (
              <p className="text-sm text-red-600 mt-1">
                {errors.contactLog.message}
              </p>
            )}
          </div>



        </div>

        {/* Submit */}
        <div className="text-center">
          <button
          onClick={()=>navigate("/")}
            type="submit"
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateDetails;
