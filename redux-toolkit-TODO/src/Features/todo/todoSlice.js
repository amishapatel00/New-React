import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: [{ id: 1, text: "Hello ji" }], // 👈 Comma added here
  editTodo: null,
};

export const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        text: action.payload,
      };
      state.todos.push(todo);
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
      if (state.editTodo?.id === action.payload) {
        state.editTodo = null;
      }
    },
    setEditTodo: (state, action) => {
      state.editTodo = action.payload;
    },
    updateTodo: (state, action) => {
      const { id, text } = action.payload;
      const todo = state.todos.find((todo) => todo.id === id);
      if (todo) {
        todo.text = text;
      }
      state.editTodo = null;
    },
  },
});

export const { addTodo, removeTodo, setEditTodo, updateTodo } = todoSlice.actions;
export default todoSlice.reducer;
