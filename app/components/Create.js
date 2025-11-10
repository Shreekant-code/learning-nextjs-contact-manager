"use client";
import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";

export const Create = () => {
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [contact, setcontact] = useState("");
  const [fees, setfees] = useState("");

  const postdata = async (e) => {
    e.preventDefault(); 

    try {
      const data = { name, email, contact, fees };

      const res = await axios.post("/api/contact", { data });

      toast.success("Contact added successfully! ✅");

     
      setname("");
      setemail("");
      setcontact("");
      setfees("");

      console.log(res);
    } catch (error) {
      toast.error("Something went wrong ❌");
      console.log(error);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-center text-black">
          Create Component
        </h1>
      </div>

      <form className="space-y-4" onSubmit={postdata}>
        <div>
          <label className="block mb-1 font-medium text-gray-700">Name</label>
          <input
            type="text"
            placeholder="Enter Name"
            value={name}
            onChange={(e) => setname(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Email</label>
          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setemail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Contact</label>
          <input
            type="text"
            placeholder="Enter Contact Number"
            value={contact}
            onChange={(e) => setcontact(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium text-gray-700">Fees</label>
          <input
            type="number"
            placeholder="Enter Fees"
            value={fees}
            onChange={(e) => setfees(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg 
                       shadow-md hover:bg-blue-700 active:bg-blue-800 transition 
                       duration-200 ease-in-out"
          >
            Add Contact
          </button>
        </div>
      </form>
    </div>
  );
};
