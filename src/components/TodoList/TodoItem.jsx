import { useState, useEffect } from "react";
import { useTodoContext } from "../../contexts/TodoContext";
import { Trans } from "@lingui/react/macro";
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
    <li>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => actions.toggleTodo(todo.id)}
      />

      {todo.isEditing ? (
        <input
          type="text"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyPress}
          onBlur={handleSave}
          autoFocus
        />
      ) : (
        <span
          onDoubleClick={() => actions.startEditTodo(todo.id)}
          style={{
            textDecoration: todo.completed
              ? "line-through"
              : "none",
          }}
        >
          {todo.text}
        </span>
      )}

      {!todo.isEditing && (
        <button
          onClick={() => actions.startEditTodo(todo.id)}
        >
          <Trans>Éditer</Trans>
        </button>
      )}

      <button
        onClick={() => actions.deleteTodo(todo.id)}
      >
        <Trans>Supprimer</Trans>
      </button>
      {!todo.archived && (
      <button
        onClick={() => actions.archiveTodo(todo.id)}
      >
        <Trans>Archiver</Trans>
      </button>
)}
    </li>
  );
}

export default TodoItem;