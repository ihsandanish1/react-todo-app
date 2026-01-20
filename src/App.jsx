import React from "react";
import { Route, Routes } from "react-router-dom";
import TodoPage from "./Pages/TodoPage";

const App = () => {
  return (
    <div className="bg-[#f5f8ff] h-[100vh]">
      <TodoPage />
    </div>
  );
};

export default App;
