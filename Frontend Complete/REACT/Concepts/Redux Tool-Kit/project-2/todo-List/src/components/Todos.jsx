import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeTodo } from '../features/todo/todoSlice';
import "./Todos.css"
const Todos = () => {
  const todos = useSelector((state) => state.todo.todos); // fixed access to .todos
  const dispatch = useDispatch();

  return (
    <div className="todos-container">
      <h2 className="heading">Todo List</h2>
      <ul className="todo-list">
        {todos.map((todo) => (
          <li key={todo.id} className="todo-item">
            <span className="todo-text">{todo.text}</span>
            <button
              className="delete-button"
              onClick={() => dispatch(removeTodo(todo.id))}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Todos;
