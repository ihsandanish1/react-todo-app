import { createContext, useEffect, useReducer } from "react";
export const TodoContext = createContext();

const initialState = {
  todos: [{ key: 1, title: "Title todo 1", status: false }],
  editText: "",
  isEdit: false,
  editId: null,
};

const saveItemToLocalStorage = (todos) => {
  localStorage.setItem("todos", JSON.stringify(todos));
};

const todoReducer = (state, action) => {
  const type = action.type;
  const data = action.payload;

  if (type === "ADD") {
    const todos = [...state.todos, data];
    saveItemToLocalStorage(todos);

    return {
      ...state,
      todos: todos,
    };
  } else if (type === "DELETE") {
    const todos = state.todos.filter((todo) => todo.key !== data);
    saveItemToLocalStorage(todos);

    return {
      ...state,
      todos: todos,
    };
  } else if (type === "TOGGLE") {
    const todos = state.todos.map((todo) =>
      todo.key === data ? { ...todo, status: !todo.status } : todo,
    );
    saveItemToLocalStorage(todos);

    return {
      ...state,
      todos: todos,
    };
  } else if (type === "EDITING") {
    return {
      ...state,
      isEdit: true,
      editText: data.text,
      editId: data.id,
    };
  } else if (type === "UPDATE") {
    const todos = state.todos.map((todo) =>
      todo.key === data.id ? { ...todo, title: data.text } : todo,
    );
    saveItemToLocalStorage(todos);
    return {
      ...state,
      todos: todos,
      isEdit: false,
      editText: "",
      editId: null,
    };
  } else if (type === "LOCAL_STORAGE") {
    return {
      ...state,
      todos: data,
    };
  } else {
    return {
      ...state,
    };
  }
};

const TodoContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialState);

  useEffect(() => {
    const todos = JSON.parse(localStorage.getItem("todos")) || [];
    if (todos.length > 0) {
      dispatch({ type: "LOCAL_STORAGE", payload: todos });
    }
  }, []);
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
