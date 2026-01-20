import { Edit2, FileEdit, SquarePen, Trash2 } from "lucide-react";
import React, { useContext, useState } from "react";
import SingleTodoItem from "./SingleTodoItem";
import { todos } from "../data/todos";
import { TodoContext } from "../context/TodoContext";

const TodoList = () => {
  const { todos } = useContext(TodoContext);
  return (
    <div className="bg-white w-[50%] mx-auto p-10 shadow-md rounded-lg flex gap-4">
      {todos.length > 0 ? (
        <div className=" w-full  flex flex-col gap-3">
          {todos?.map((item) => (
            <SingleTodoItem
              key={item.key}
              id={item.key}
              title={item.title}
              status={item.status}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center w-full gap-4">
          <SquarePen size={30} />
          <p className="text-gray-500 text-xl">
            No todos yet. Add one above to get started!
          </p>
        </div>
      )}
    </div>
  );
};

export default TodoList;
