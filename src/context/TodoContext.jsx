import { createContext, useReducer } from "react";
export const TodoContext = createContext();

const initialState = {
  todos: [{ key: 1, title: "Title todo 1", status: false }],
  editText: "",
  isEdit: false,
  editId: null,
};

const todoReducer = (state, action) => {
  const type = action.type;
  const data = action.payload;

  if (type === "ADD") {
    return {
      ...state,
      todos: [...state.todos, data],
    };
  } else if (type === "DELETE") {
    return {
      ...state,
      todos: state.todos.filter((todo) => todo.key !== data),
    };
  } else if (type === "TOGGLE") {
    return {
      ...state,
      todos: state.todos.map((todo) =>
        todo.key === data ? { ...todo, status: !todo.status } : todo,
      ),
    };
  } else if (type === "EDITING") {
    return {
      ...state,
      isEdit: true,
      editText: data.text,
      editId: data.id,
    };
  } else if (type === "UPDATE") {
    return {
      ...state,
      todos: state.todos.map((todo) =>
        todo.key === data.id ? { ...todo, title: data.text } : todo,
      ),
      isEdit: false,
      editText: "",
      editId: null,
    };
  }
};

const TodoContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  return (
    <TodoContext.Provider
      value={{
        todos: state.todos,
        dispatch,
        editText: state.editText,
        editId: state.editId,
        isEdit: state.isEdit,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};

export default TodoContextProvider;
