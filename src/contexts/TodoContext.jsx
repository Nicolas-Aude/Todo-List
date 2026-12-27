import React, {
  createContext,
  useContext,
  useEffect,
  useReducer,
} from "react";

import {
  TODO_ACTIONS,
  todoReducer,
} from "../reducers/TodoReducer";

import {
  initialState as todoInitialState
} from "../hooks/useReducer.js"

import useTodoApi from "../hooks/useTodoApi";

const TodoContext = createContext();

export const useTodoContext = () => {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodoContext must be used within TodoProvider");
  }

  return context;
};

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    todoReducer,
    todoInitialState
  );

  const {
    todos: apiTodos,
    loading: apiLoading,
    error: apiError,
    addTodo: apiAddTodo,
    updateTodo: apiUpdateTodo,
    deleteTodo: apiDeleteTodo,
    fetchTodos: refetch,
  } = useTodoApi();

  // Synchroniser les todos
  useEffect(() => {
    dispatch({
      type: TODO_ACTIONS.SET_TODOS,
      payload: apiTodos,
    });
  }, [apiTodos]);

  useEffect(() => {
    dispatch({
      type: TODO_ACTIONS.SET_LOADING,
      payload: apiLoading,
    });

    dispatch({
      type: TODO_ACTIONS.SET_ERROR,
      payload: apiError,
    });
  }, [apiLoading, apiError]);

  const startRequest = () => {
    dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
    dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: null });
  };

  const handleError = (error) => {
    dispatch({
      type: TODO_ACTIONS.SET_TODOS,
      payload: apiTodos,
    });

    dispatch({
      type: TODO_ACTIONS.SET_ERROR,
      payload: error.message,
    });
  };

  // Action creators avec mise à jour optimiste
  const actions = {
    addTodo: async (text) => {
      startRequest();
      try {
        const newTodo = await apiAddTodo(text);
        dispatch({
          type: TODO_ACTIONS.ADD,
          payload: newTodo,
        });
      } catch (error) {
        handleError(error);
      } finally {
        dispatch({
          type: TODO_ACTIONS.SET_LOADING,
          payload: false,
        });
      }
    },
    updateTodo: async (id, text) => {
      await actions.saveTodo(id, text);
    },
    deleteTodo: async (id) => {
      startRequest();
      try {
        await apiDeleteTodo(id);

        dispatch({
          type: TODO_ACTIONS.DELETE,
          payload: { id },
        });
      } catch (error) {
        handleError(error);
      } finally {
        dispatch({
          type: TODO_ACTIONS.SET_LOADING,
          payload: false,
        });
      }
    },
    toggleTodo: async (id) => {
      startRequest();
      try {
        const currentTodo = state.todos.find((todo) => todo.id === id);
        if (!currentTodo) return;
        const updatedTodo = await apiUpdateTodo(id, {
          text: currentTodo.text,
          completed: !currentTodo.completed,
        });
        dispatch({
          type: TODO_ACTIONS.UPDATE,
          payload: {
            ...updatedTodo,
            id,
            completed: !currentTodo.completed,
          },
        });
      } catch (error) {
        handleError(error);
      } finally {
        dispatch({
          type: TODO_ACTIONS.SET_LOADING,
          payload: false,
        });
      }
    },
    startEditTodo: (id) => {
      dispatch({
        type: TODO_ACTIONS.START_EDIT,
        payload: {
          id,
        },
      });
    },
    cancelEditTodo: (id) => {
      dispatch({
        type: TODO_ACTIONS.CANCEL_EDIT,
        payload: { id },
      });
    },
    setTodos: (todos) => {
      dispatch({
        type: TODO_ACTIONS.SET_TODOS,
        payload: todos,
      });
    },
    setFilter: (filter) => {
      dispatch({
        type: TODO_ACTIONS.SET_FILTER,
        payload: filter,
      });
    },
    saveTodo: async (id, text) => {
      startRequest();
      try {
        const currentTodo = state.todos.find((todo) => todo.id === id);

        const updatedTodo = await apiUpdateTodo(id, {
          text,
          completed: currentTodo?.completed ?? false,
        });
        dispatch({
          type: TODO_ACTIONS.UPDATE,
          payload: {
            ...updatedTodo,
            id,
            text,
            isEditing: false,
          },
        });
      } catch (error) {
        handleError(error);
      } finally {
        dispatch({
          type: TODO_ACTIONS.SET_LOADING,
          payload: false,
        });
      }
    },
    archiveTodo: (id) => {
      dispatch({
        type: TODO_ACTIONS.ARCHIVE,
        payload: { id },
      });
    },

    restoreTodo: (id) => {
      dispatch({
        type: TODO_ACTIONS.RESTORE,
        payload: { id },
      });
    },
    // TODO: Ajoutez les autres méthodes pour les actions définies dans le reducer
  };

  // Sélecteurs (computed values)
  const selectors = {
    getTodos: () => {
      const activeTodos = state.todos.filter(
        (todo) => !todo.archived
      );
      switch (state.filter) {
        case "active":
          return activeTodos.filter((todo) => !todo.completed);
        case "completed":
          return activeTodos.filter((todo) => todo.completed);
        default:
          return activeTodos;
      }
    },

    getArchivedTodos: () => {
      return state.todos.filter((todo) => todo.archived);
    },

    getStats: () => {
      const activeTodos = state.todos.filter(
        (todo) => !todo.archived
      );

      const total = activeTodos.length;
      const completed = activeTodos.filter(
        (todo) => todo.completed
      ).length;

      return {
        total,
        active: total - completed,
        completed,
      };
    },
};

  const value = {
    state,
    actions,
    selectors,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};