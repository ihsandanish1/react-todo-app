import { Edit2, Trash2 } from "lucide-react";
import React, { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

const SingleTodoItem = ({ title, status, id }) => {
  const { dispatch } = useContext(TodoContext);

  return (
    <div className=" flex justify-between bg-gray-100 p-3 ">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={status === true}
          onChange={() => dispatch({ type: "TOGGLE", payload: id })}
        />
        <p className={status === true ? "line-through" : ""}>{title}</p>
      </div>
      <div className="flex items-center gap-2">
        <Edit2
          size={18}
          onClick={() =>
            dispatch({ type: "EDITING", payload: { text: title, id: id } })
          }
          className="cursor-pointer hover:text-green-600"
        />
        <Trash2
          size={18}
          onClick={() => dispatch({ type: "DELETE", payload: id })}
          className="cursor-pointer hover:text-red-600"
        />
      </div>
    </div>
  );
};

export default SingleTodoItem;
