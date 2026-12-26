import { useState } from "react";

function useTodoApi() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  return {
    todos,
    setTodos,
    loading,
    setLoading,
    error,
    setError,
  };
}

export default useTodoApi;
