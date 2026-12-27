
import { useTodoContext } from "../../contexts/TodoContext";
import { Trans } from "@lingui/react/macro";
import TodoItem from "./TodoItem";
import TodoForm from "./TodoForm";

import { useEffect } from "react";
import { useLingui } from "@lingui/react";

function TodoList() {
  const { i18n } = useLingui();

  useEffect(() => {
    document.title = i18n._("Ma Todo List");
  }, [i18n]);

  const { state, actions, selectors } = useTodoContext();
  const todos = selectors.getTodos();
  const stats = selectors.getStats();

  return (
  <div className="todo-container">
    <main id="main-content" tabIndex="-1">

      {/* Titre */}
      <h1><Trans>Ma Todo List</Trans></h1>

      {/* Statistiques */}
      <div className="todo-stats">
        <p>
          {stats.completed} / {stats.total} <Trans>tâches terminées</Trans>

          {stats.active > 0 && (
            <> • {stats.active} <Trans>restantes</Trans></>
          )}
        </p>
      </div>

      {/* Formulaire d'ajout */}
      <TodoForm />

      {/* Filtres */}
      <div className="todo-filters">
          <button
            className={state.filter === "all" ? "active" : ""}
            onClick={() => actions.setFilter("all")}
          >
            <Trans>
              Toutes
            </Trans>
          </button>

          <button
            className={state.filter === "active" ? "active" : ""}
            onClick={() => actions.setFilter("active")}
          >
            <Trans>
              Actives
            </Trans>
          </button>

          <button
            className={state.filter === "completed" ? "active" : ""}
            onClick={() => actions.setFilter("completed")}
          >
            <Trans>
              Terminées
            </Trans>
          </button>
        </div>

        {/* Liste des tâches */}
        <div className="todo-list">

          {stats.total === 0 ? (
            <div className="empty-state">
              Aucune tâche pour le moment.
            </div>
          ) : todos.length === 0 ? (
            <div className="empty-state">
              <Trans>
                Aucune tâche dans cette catégorie.
              </Trans>
            </div>
          ) : (
            <ul>
              {todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                />
              ))}
            </ul>
          )}

        </div>
      </main>
    </div>
  );
}
export default TodoList;
