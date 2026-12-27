import PageNotFound from "./components/ErrorPages/PageNotFound";
import Header from "./components/Header/Header";
import './App.css'

import { TodoProvider } from "./contexts/TodoContext";
import TodoList from "./components/TodoList/TodoList";

import { Routes, Route, Navigate } from "react-router";
import { PATHS } from "./paths";

import ArchivedTodos from "./components/ArchivedTodos/ArchivedTodos";

function App() {
  return (
    <TodoProvider>
      <Header/>
      <Routes>
        <Route
          path={PATHS.HOME.href}
          element={<TodoList />}
        />
        <Route path={PATHS.TODOS.href} element={<TodoList />} />
        {/* Redirection de la racine vers /todos */}
        <Route
          path={PATHS.ARCHIVES.href}
          element={<ArchivedTodos />}
        />
        <Route path="/" element={<Navigate to={PATHS.TODOS.href} replace />} />
        <Route
          path="/*"
          element={<PageNotFound />}
        />
      </Routes>
    </TodoProvider>
  );
}

export default App;