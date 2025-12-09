import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addTodo } from "./todoSlice";

const AddTodo = () => {
  const [input, setInput] = useState("");
  const dispatch = useDispatch();

  const addTodoHandler = () => {
    if (input.trim() === "") return;
    dispatch(addTodo(input));
    setInput("");
  };

  return (
    <div className="flex flex-col items-center mt-6">
      <input
        type="text"
        className="border p-2 m-3 rounded-lg w-2/3 text-black"
        placeholder="Enter Todo here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        className="border p-2 m-3 rounded-lg bg-green-600 text-white border-white"
        onClick={addTodoHandler}
      >
        Save
      </button>
    </div>
  );
};

export default AddTodo;
