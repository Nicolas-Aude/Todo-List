import { todoReducer } from "../../reducers/TodoReducer";
import { useReducer } from "react";
import {
  initialState as todoInitialState,
  todoReducer,
  TODO_ACTIONS
} from "../../reducers/TodoReducer";
import { TodoProvider } from "../../contexts/TodoContext";
function TodoItem({ todo }) {
    const [state, dispatch] = useReducer(
        todoReducer,
        todoInitialState
    );
    return (
        <div>
            <button onClick={() => dispatch({
                type: "ADD",
                payload: {
                    id: Date.now(),
                    text: "Tâche",
                    isEditing: false,
                    completed: false
                }
            })}>
                Ajouter
            </button>
            <ul>
                {state.todos.map((t) => (
                    <li key={t.id} onClick={() =>
                        dispatch({
                            type: TODO_ACTIONS.DELETE,
                            payload: { id: t.id }
                        })}>
                        {t.label}
                    </li>
                ))}
            </ul>
        </div>
    );
}