import { createContext, useContext, useReducer } from "react";
import ToDoReducerFunction from "../reducers/to-do-reducer";

export let ToDosContext = createContext([]);

let ToDosProvider = ({ children }) => {
  let [toDos, toDosDispatch] = useReducer(ToDoReducerFunction, []);
  return (
    <ToDosContext.Provider
      value={{ toDos: toDos, toDoDispatch: toDosDispatch }}
    >
      {children}
    </ToDosContext.Provider>
  );
};

export let useToDos = () => {
  return useContext(ToDosContext);
};
export default ToDosProvider;

// You can Split the reducer in 2 context =>
// first to (todos)
// second to (dispatch)
