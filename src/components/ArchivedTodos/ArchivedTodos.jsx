import { useTodoContext } from "../../contexts/TodoContext";
import { Trans } from "@lingui/react/macro";
import { useEffect } from "react";
import { useLingui } from "@lingui/react";

function ArchivedTodos() {
  const { i18n } = useLingui();

  useEffect(() => {
    document.title = i18n._("Tâches archivées");
  }, [i18n]);
  const { actions, selectors } = useTodoContext();
  const archivedTodos = selectors.getArchivedTodos();

  return (
    <main>
      <h1>
        <Trans>Tâches archivées</Trans>
      </h1>

      <p>
        <Trans>Retrouve ici tes tâches archivées.</Trans>
      </p>

      {archivedTodos.length === 0 ? (
        <p>
          <Trans>Aucune tâche archivée.</Trans>
        </p>
      ) : (
        <ul>
          {archivedTodos.map((todo) => (
            <li key={todo.id}>
              <span
                style={{
                  textDecoration: todo.completed
                    ? "line-through"
                    : "none",
                }}
              >
                {todo.text}
              </span>

              <button
                onClick={() => actions.restoreTodo(todo.id)}
              >
                <Trans>Restaurer</Trans>
              </button>

              <button
                onClick={() => actions.deleteTodo(todo.id)}
              >
                <Trans>Supprimer</Trans>
              </button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default ArchivedTodos;