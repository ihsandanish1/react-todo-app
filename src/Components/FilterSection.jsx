import React, { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

const FilterSection = () => {
  const { todos } = useContext(TodoContext);

  const total = todos.length;
  const remaining = todos.filter((t) => t.status === false).length;
  const completed = total - remaining;

  return (
    <div className="bg-white w-[50%] mx-auto p-10 shadow-md rounded-lg flex flex-col gap-4 my-4 ">
      <div className="bg-white flex gap-2 mx-auto w-full">
        <div className="rounded-lg bg-gray-300 p-4 w-[30%] text-center">
          <h2 className="text-2xl font-bold  text-black">{total}</h2>
          <p>Total</p>
        </div>
        <div className="rounded-lg bg-[#e6ffe6] w-[30%] p-4 text-center">
          <h2 className="text-2xl font-bold  text-green-600">{completed}</h2>
          <p>Completed</p>
        </div>
        <div className="rounded-lg bg-[#fff0e6] w-[30%] p-4 text-center">
          <h2 className="text-2xl font-bold  text-orange-500">{remaining}</h2>
          <p>Remaining</p>
        </div>
      </div>
      <div className="bg-white flex gap-4">
        <div className="bg-[#4a86f7] text-white p-2 flex rounded gap-2">
          <h2>All</h2>
          <p>({total})</p>
        </div>
        <div className="bg-gray-300 p-2 flex rounded gap-2">
          <h2>Active</h2>
          <p>({remaining})</p>
        </div>
        <div className="bg-gray-300 p-2 flex rounded gap-2">
          <h2>Completed</h2>
          <p>({completed})</p>
        </div>
      </div>
    </div>
  );
};

export default FilterSection;
