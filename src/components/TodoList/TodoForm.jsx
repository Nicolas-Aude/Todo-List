import { useState } from "react";
import { useTodoContext } from "../../contexts/TodoContext";

function TodoForm({ todo }) {
    const { actions } = useTodoContext();
    const [inputText, setInputText] = useState('');
    const handleSubmit = (e) => {
        if (inputText.trim().length === 0) {
            return;
        }
        actions.addTodo(inputText.trim());
        setInputText('');
        e.preventDefault();
    };
}
export default TodoForm;