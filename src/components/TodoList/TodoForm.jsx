import { useState } from "react";
import { useTodoContext } from "../../contexts/TodoContext";

function TodoForm({ todo }) {
    const { actions } = useTodoContext();
    const [inputText, setInputText] = useState('');
    const handleSubmit = () => {};
}
export default TodoForm;