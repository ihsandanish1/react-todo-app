import React, { useContext, useEffect, useState } from "react";
import { TodoContext } from "../context/TodoContext";

const InputSection = ({}) => {
  const [value, setValue] = useState("");
  const [editValue, setEditValue] = useState("");

  const { dispatch, isEdit, editText, editId } = useContext(TodoContext);

  const handleTodo = () => {
    const newTodo = {
      key: new Date().getSeconds(),
      title: value,
      status: false,
    };

    dispatch({ type: "ADD", payload: newTodo });
    setValue("");
  };

  const handleEdit = () => {
    dispatch({ type: "UPDATE", payload: { text: editValue, id: editId } });
  };

  useEffect(() => {
    isEdit && setEditValue(editText);
  }, [editText]);

  return (
    <div className="bg-white w-[50%] mx-auto p-10 shadow-md rounded-lg flex gap-4">
      {isEdit ? (
        <input
          className="border p-3 rounded-lg flex-1 "
          type="text"
          placeholder="What needs to be done?"
          onChange={(e) => setEditValue(e.target.value)}
          value={editValue}
        />
      ) : (
        <input
          className="border p-3 rounded-lg flex-1 "
          type="text"
          placeholder="What needs to be done?"
          onChange={(e) => setValue(e.target.value)}
          value={value}
        />
      )}
      <button
        className="bg-[#4a86f7] p-3 border w-[60px] rounded-lg cursor-pointer hover:bg-[#4a867f] text-white"
        onClick={() => {
          isEdit ? handleEdit() : handleTodo();
        }}
      >
        {isEdit ? "Update" : "Add"}
      </button>
    </div>
  );
};

export default InputSection;
