
import { useState } from "react";
import { useTodoContext } from "../../contexts/TodoContext";
import { Trans, useLingui } from "@lingui/react/macro";

function TodoForm() {
  const { state, actions } = useTodoContext();
  const { t } = useLingui();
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
    <><form onSubmit={handleSubmit}>
      <input
        type="text"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Ajouter une nouvelle tâche..." />
      <button
        type="submit"
        disabled={inputText.trim() === ""}
      >
        Ajouter
      </button>
    </form>
    <div className="form-status">
        {state.loading && (
          <span>Chargement en cours...</span>
        )}

        {state.error !== null && (
          <span className="error-message">
            {state.error}
          </span>
        )}
      
    </div></>
  );
}

export default TodoForm;
