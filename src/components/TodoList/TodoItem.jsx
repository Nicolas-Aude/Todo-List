import { todoReducer } from "../../reducers/TodoReducer";
import { initialState as todoInitialState } from "../../hooks/useReducer";
import { TodoProvider } from "../../contexts/TodoContext";
function TodoList() {
    const [state, dispatch] = useReducer(
        todoReducer,
        todoInitialState
    );
    return (
        <div>
            <button onClick={() => dispatch({
                type: "ADD",
                payload: { id: Date.now(), label: "Tâche" },
            })}>
                Ajouter
            </button>
            <ul>
                {state.todos.map((t) => (
                    <li key={t.id} onClick={() =>
                        dispatch({ type: "REMOVE", id: t.id })}>
                        {t.label}
                    </li>
                ))}
            </ul>
        </div>
    );
}