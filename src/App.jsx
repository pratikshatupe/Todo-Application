import React from "react";
import { useSelector, useDispatch } from "react-redux";
import AddTodo from "./AddTodo";
import { removeTodo } from "./todoSlice";

function App() {
  const todos = useSelector((state) => state.todos.todos);
  const dispatch = useDispatch();

  return (
    <div className="flex flex-col items-center mt-10">
      <AddTodo />
      <ul className="m-3 w-2/3">
        {todos.map((todo) => (
          <li
            key={todo.id}
            className="flex justify-between items-center border p-2 m-2 rounded-lg bg-gray-100"
          >
            <span>{todo.text}</span>
            <button
              className="border p-2 rounded-lg bg-red-600 text-white border-white"
              onClick={() => dispatch(removeTodo(todo.id))}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
