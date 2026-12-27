import PageNotFound from "./components/ErrorPages/PageNotFound";
import Header from "./components/Header/Header";
import './App.css'

import { TodoProvider } from "./contexts/TodoContext";
import TodoList from "./components/TodoList/TodoList";

import { Routes, Route, Navigate } from "react-router";
import { PATHS } from "./paths";

import ArchivedTodos from "./components/ArchivedTodos/ArchivedTodos";

import { Trans } from "@lingui/react/macro";

function App() {
  return (
    <TodoProvider>
      <a
        href="#main-content"
        className="skip-link"
        onClick={(event) => {
          event.preventDefault();

          const mainContent = document.getElementById("main-content");

          if (mainContent) {
            mainContent.focus();
          }
        }}
      >
        <Trans>Aller au contenu principal</Trans>
      </a>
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