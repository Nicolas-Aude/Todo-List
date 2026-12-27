import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import PageNotFound from "./components/ErrorPages/PageNotFound";
import LangSelector from "./components/Header/LangSelector"
import './App.css'

import { TodoProvider } from "./contexts/TodoContext";
import TodoList from "./components/TodoList/TodoList";

import { Routes, Route, Navigate } from "react-router";
import { PATHS } from "./paths";

function App() {
  return (
    <TodoProvider>
      <LangSelector/>
      <Routes>
        <Route path={PATHS.TODOS.href} element={<TodoList />} />
        {/* Redirection de la racine vers /todos */}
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