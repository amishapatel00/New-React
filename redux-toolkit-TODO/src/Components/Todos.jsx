import { useSelector, useDispatch } from 'react-redux';
import { removeTodo, setEditTodo } from '../Features/todo/todoSlice';

function Todos() {
  // Note: If your store.js has reducer: { todo: todoReducer }, use state.todo.todos instead
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  return (
    <ul className="list-none mt-6">
      {todos.map((todo) => (
        <li
          className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded"
          key={todo.id}
        >
          <div className="text-white">{todo.text}</div>
          <div className="space-x-2">
            {/* Click this to load the todo into the input box */}
            <button
              onClick={() => dispatch(setEditTodo(todo))}
              className="text-white bg-yellow-500 border-0 py-1 px-4 focus:outline-none hover:bg-yellow-600 rounded text-md"
            >
              Edit
            </button>

            <button
              onClick={() => dispatch(removeTodo(todo.id))}
              className="text-white bg-red-500 border-0 py-1 px-4 focus:outline-none hover:bg-red-600 rounded text-md"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default Todos;
