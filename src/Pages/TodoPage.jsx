import React, { useContext, useState } from "react";
import TodoHeader from "../Components/TodoHeader";
import InputSection from "../Components/InputSection";
import FilterSection from "../Components/FilterSection";
import TodoList from "../Components/TodoList";
import { TodoContext } from "../context/TodoContext";

const TodoPage = () => {
  return (
    <div>
      <TodoHeader />
      <InputSection />
      <FilterSection />
      <TodoList />
    </div>
  );
};

export default TodoPage;
