import { useState } from "react";
import { addTodo, updateTodo } from "../Features/todo/todoSlice";
import { useDispatch, useSelector } from "react-redux";

function AddTodo() {
  const editTodo = useSelector((state) => state.editTodo);
  // Initializes directly with editTodo.text when editing, or '' when adding
  const [input, setInput] = useState(editTodo ? editTodo.text : '');
  const dispatch = useDispatch();

  const submitHandler = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    if (editTodo) {
      dispatch(updateTodo({ id: editTodo.id, text: input }));
    } else {
      dispatch(addTodo(input));
    }
    setInput('');
  };

  return (
    <form onSubmit={submitHandler} className="space-x-3 mt-12">
      <input
        type="text"
        className="bg-gray-800 rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900 text-base outline-none text-gray-100 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
        placeholder="Enter a Todo..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        type="submit"
        className={`text-white border-0 py-2 px-6 focus:outline-none rounded text-lg ${
          editTodo
            ? "bg-green-500 hover:bg-green-600"
            : "bg-indigo-500 hover:bg-indigo-600"
        }`}
      >
        {editTodo ? "Update Todo" : "Add Todo"}
      </button>
    </form>
  );
}

export default AddTodo;
