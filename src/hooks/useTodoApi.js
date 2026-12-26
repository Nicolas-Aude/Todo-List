import { useState, useEffect } from "react";

const BASE_URL = "https://dummyjson.com";
export const USER_ID = 1;

const useTodoApi = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Récupérer tous les todos
  const fetchTodos = async (limit = 10) => {
    try {
      setLoading(true);
      setError(null);

      const response = await fetch(`${BASE_URL}/todos?limit=${limit}`);

      if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }

      const data = await response.json();
      // Adapter les données de l'API au format local
      const adaptedTodos = data.todos.map((todo) => ({
        id: todo.id,
        text: todo.todo,
        completed: todo.completed,
        isEditing: false,
        userId: todo.userId,
      }));

      setTodos(adaptedTodos);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async (text) => {
    try {
      setError(null);

      const response = await fetch(`${BASE_URL}/todos/add`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          todo: text,
          completed: false,
          userId: USER_ID,
        }),
      });

      if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }

      const data = await response.json();

      const maxId = todos.reduce(
        (max, todo) => Math.max(max, todo.id),
        0
      );

      const newTodo = {
        id: maxId + 1,
        text: data.todo,
        completed: data.completed,
        isEditing: false,
        userId: data.userId,
      };

      setTodos((prevTodos) => [...prevTodos, newTodo]);

      return newTodo;

    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateTodo = async (id, updates) => {
    try {
      setError(null);

      const response = await fetch(`${BASE_URL}/todos/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          todo: updates.text,
          completed: updates.completed,
          userId: USER_ID,
        }),
      });

      if (!response.ok && response.status !== 404) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }

      let updatedTodo;

      if (response.status === 404) {
        updatedTodo = {
          id,
          ...updates,
        };
      } else {
        const data = await response.json();

        updatedTodo = {
          id,
          text: data.todo ?? updates.text,
          completed: data.completed ?? updates.completed,
          isEditing: false,
          userId: data.userId ?? USER_ID,
        };
      }

      setTodos((prevTodos) =>
        prevTodos.map((todo) =>
          todo.id === id
            ? { ...todo, ...updatedTodo }
            : todo
        )
      );

      return updatedTodo;

    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteTodo = async (id) => {
    try {
      setError(null);

      const response = await fetch(`${BASE_URL}/todos/${id}`, {
        method: "DELETE",
      });

      if (!response.ok && response.status !== 404) {
        throw new Error(`Erreur HTTP : ${response.status}`);
      }

      setTodos((prevTodos) =>
        prevTodos.filter((todo) => todo.id !== id)
      );

      return id;

    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // Récupérer les tâches au montage du hook
  useEffect(() => {
    fetchTodos();
  }, []);

  return {
    todos,
    setTodos,
    loading,
    error,
    fetchTodos,
    addTodo,
    updateTodo,
    deleteTodo,
  };
};