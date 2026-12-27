import { useState, useEffect } from "react";
import { useTodoContext } from "../../contexts/TodoContext";
import { Trans } from "@lingui/react/macro";
import "./TodoItem.css";
function TodoItem({ todo }) {
  const { actions } = useTodoContext();

  const [editText, setEditText] = useState(todo.text);

  useEffect(() => {
    if (todo.isEditing) {
      setEditText(todo.text);
    }
  }, [todo.isEditing, todo.text]);

  const handleSave = () => {
    if (editText.trim() !== "") {
      actions.saveTodo(todo.id, editText.trim());
    } else {
      setEditText(todo.text);
      actions.cancelEditTodo(todo.id);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSave();
    }

    if (e.key === "Escape") {
      setEditText(todo.text);
      actions.cancelEditTodo(todo.id);
    }
  };

  return (
<li className="todo-item">
  <input
    className="todo-checkbox"
    type="checkbox"
    checked={todo.completed}
    onChange={() => actions.toggleTodo(todo.id)}
    aria-label={`Terminer ${todo.text}`}
  />

  <div className="todo-content">
    {todo.isEditing ? (
      <input
        className="todo-edit-input"
        type="text"
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        onKeyDown={handleKeyPress}
        onBlur={handleSave}
        autoFocus
      />
    ) : (
      <span
        className={`todo-text ${todo.completed ? "completed" : ""}`}
        onDoubleClick={() => actions.startEditTodo(todo.id)}
      >
        {todo.text}
      </span>
    )}
  </div>

  <div className="todo-actions">
    {!todo.isEditing && (
      <button
        className="todo-button edit-button"
        onClick={() => actions.startEditTodo(todo.id)}
      >
        <Trans>Éditer</Trans>
      </button>
    )}

    <button
      className="todo-button delete-button"
      onClick={() => actions.deleteTodo(todo.id)}
    >
      <Trans>Supprimer</Trans>
    </button>

    {!todo.archived && (
      <button
        className="todo-button archive-button"
        onClick={() => actions.archiveTodo(todo.id)}
      >
        <Trans>Archiver</Trans>
      </button>
    )}
  </div>
</li>
  );
}

export default TodoItem;