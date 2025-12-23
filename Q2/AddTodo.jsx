import { useContext, useRef } from "react";
import { TodoContext } from "../context/TodoContext";

const AddTodo = () => {
  const { addTodo } = useContext(TodoContext);
  const inputRef = useRef();

  const handleAdd = () => {
    if (inputRef.current.value.trim() === "") return;
    addTodo(inputRef.current.value);
    inputRef.current.value = "";
  };

  return (
    <>
      <input ref={inputRef} placeholder="Enter todo" />
      <button onClick={handleAdd}>Add</button>
    </>
  );
};

export default AddTodo;
