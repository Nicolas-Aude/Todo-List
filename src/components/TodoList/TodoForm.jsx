
import { useState } from "react";
import { useTodoContext } from "../../contexts/TodoContext";

function TodoForm() {
  const { state, actions } = useTodoContext();

  const [inputText, setInputText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    if (inputText.trim() === '') {
      return;
    }

    actions.addTodo(inputText.trim());

    setInputText('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Ajouter une nouvelle tâche..."
      />

      <button
        type="submit"
        disabled={inputText.trim() === ""}
      >
        Ajouter
      </button>
    </form>
    
  );
}

export default TodoForm;
