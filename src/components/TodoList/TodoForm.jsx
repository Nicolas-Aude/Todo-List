import { useState } from "react";
import { useTodoContext } from "../../contexts/TodoContext";

function TodoForm({ todo }) {
    const { actions } = useTodoContext();
    const [inputText, setInputText] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
    };
}
export default TodoForm;