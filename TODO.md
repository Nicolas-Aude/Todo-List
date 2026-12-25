# TP2 -- TP6 : Création d'une application de gestion des tâches avec React

ℹ️ TP fil rouge à réaliser en binôme ou en trinôme



## Objectifs pédagogiques

À la fin de ce TP, vous serez capables de :

- Créer et organiser des composants React en arborescence
- Utiliser JSX pour décrire l'interface utilisateur
- Manipuler les hooks principaux
- Interroger une API externe
- Gérer les états de chargement et d'erreur
- Gérer les interactions clavier pour l'accessibilité

## Formation des groupes

Constituez un groupe de 2 ou 3 personnes parmi les membres de votre séance de TP.
Un regroupement entre différents TP sera possible en cas de manque d’étudiants dans un groupe.

## Mise en place initiale

### Création d'un dépôt sur le GitLab de l'école

- [Lien vers le GitLab de l'école](https://gitlab.ecole.ensicaen.fr)

1. Créez **un seul** dépôt nommé `todo-list` par groupe
2. Ajoutez les membres de votre groupe en tant que `Maintainer`
3. Ajoutez votre chargé de TP en tant que `Reporter`

> **Note :** Effectuez des commits réguliers, atomiques et clairs.

### Création du projet

Pour ce projet, nous utiliserons le bundler **Vite**.
Il offre des fonctionnalités intéressantes, notamment la création rapide d’un projet React.

> **Note** : vérifiez votre version de `node.js` avec `node -v`.
> La version requise est
> `>= 22.x.x`. Suivez les indications du TP0 pour faire l'installation.

```bash
yarn create vite todo-list --template react
cd todo-list
yarn run dev
```

Ajoutez le fichier `.gitignore` fourni à la racine de votre projet.
Il permet d'éviter d'envoyer des fichiers inutiles à versionner tq. le contenu
de `node_modules`.

### Structure de fichiers recommandée

Vous pouvez ensuite modifier la structure du dossier afin d’obtenir l’arborescence suivante :

```bash
src/
├── assets/
├── components/
├── contexts/
├── hooks/
├── reducers/
├── App.jsx
├── App.css
└── main.jsx
```

Pour des projets plus volumineux, vous pouvez consulter ces guides :

- [Robin Wieruch - React Folder Structure in 5 Steps](https://www.robinwieruch.de/react-folder-structure/)
- [Why I Recommend a Feature-Driven Approach to Software Design](https://khalilstemmler.com/articles/software-design-architecture/feature-driven/)
- [Bulletproof React - Project Structure](https://github.com/alan2207/bulletproof-react/blob/master/docs/project-structure.md)

## Mise en page de l'application

La mise en page de l’application est laissée à votre initiative.
Vous pouvez donc choisir la structure, la disposition des éléments et le style visuel selon vos préférences.

Gardez cependant à l’esprit que l’ergonomie et la lisibilité priment sur l’esthétique : une interface claire et intuitive facilitera la prise en main de votre application.

### Bonnes pratiques recommandées

- Utilisez une hiérarchie visuelle claire (titres, sous-titres, zones de contenu).
- Veillez à la cohérence graphique (couleurs, typographies, espacements).
- Assurez un alignement harmonieux des éléments pour éviter les déséquilibres visuels.
- Testez votre interface sur différentes tailles d’écran (ordinateur, tablette, mobile).

## ⚠️ Pensez à l'accessibilité

Nous verrons en CM les points critiques liés à l’accessibilité.
Une fois ces notions abordées, pensez à effectuer des contrôles réguliers avec les extensions présentées en CM et appliquez les correctifs nécessaires.

**Ces aspects seront pris en compte lors de l’évaluation.**

## Création de la Todo List

### Structure de base avec Context et Reducer

Dans cette partie, nous allons utiliser les outils `Context` et `Reducer` afin de gérer notre ensemble de todos de manière centralisée et d’éviter le _props drilling_.

Un _context_ sert à partager des données entre plusieurs composants sans avoir à les transmettre manuellement à chaque niveau via les props (ce qu’on appelle le _props drilling_).
Avec la Context API, on crée un contexte global pour certaines données (ex. l’utilisateur, le thème, la langue…).
Ainsi, n’importe quel composant “enfant” peut y accéder directement, sans passer par des props intermédiaires.

- **Sans contexte** : les données doivent être propagées de parent en enfant à chaque niveau.
- **Avec contexte** : tu définis une source globale de données, et les composants y accèdent directement grâce au hook `useContext`.

Un _reducer_ est une fonction qui gère l’évolution d’un état complexe (souvent composé de plusieurs valeurs) de façon prévisible et centralisée.
On l’utilise avec le hook `useReducer`, une alternative à `useState` lorsque l’état et sa logique deviennent plus élaborés.

#### Création du reducer de todos

Une todo est un objet avec les propriétés suivantes :

- `id`
- `text`
- `isEditing`
- `completed`

Dans le fichier `src/reducers/TodoReducer.js`, implémentez :

1. **La liste des actions**

   ```js
   export const TODO_ACTIONS = {
     ADD: "ADD",
     UPDATE: "UPDATE",
     DELETE: "DELETE",
     TOGGLE: "TOGGLE",
     START_EDIT: "START_EDIT",
     CANCEL_EDIT: "CANCEL_EDIT",
     SET_TODOS: "SET_TODOS",
     SET_FILTER: "SET_FILTER",
     // etc.
   };
   ```

   > Les encoder dans une table de constantes permet d’éviter les erreurs de frappe et de profiter de l’autocomplétion.

2. **L’état initial**, que le reducer traitera via le hook `useReducer` :

   ```js
   export const initialState = {
     todos: [
       { id: 1, text: "Todo 1", isEditing: false, completed: true },
       { id: 2, text: "Todo 2", isEditing: false, completed: false },
       { id: 3, text: "Todo 3", isEditing: false, completed: false },
     ],
     filter: "all", // all, active, completed
   };
   ```

3. **La fonction `todoReducer`**, à compléter.
   Elle contient les opérations à effectuer selon l’action déclenchée.
   Tu peux utiliser dans ta “boîte à outils” : `map`, `filter`, les opérateurs de comparaison et le spread `...`.

   Paramètres :

   - `state` : l’état actuel des données.
   - `action` : un objet décrivant l’intention de modification, contenant au minimum une propriété `type` et éventuellement un `payload` (données supplémentaires).

   ```js
   export const todoReducer = (state, action) => {
     switch (action.type) {
       case TODO_ACTIONS.SET_TODOS:
         return {
           ...state,
           todos: action.payload,
         };

       case TODO_ACTIONS.ADD:
         return {
           ...state,
           todos: [...state.todos, action.payload],
         };

       // TODO: Implémentez les autres actions
     }
   };
   ```

#### Création du Context

Dans le fichier `src/contexts/TodoContext.jsx`, implémentez :

- `actions` : contient l’ensemble des fonctions permettant de manipuler les todos.
- `selectors` : contient les fonctions permettant de filtrer et de compter les tâches restantes.

```js
import React, { createContext, useContext, useEffect, useReducer } from "react";
import {
  TODO_ACTIONS,
  todoReducer,
  initialState as todoInitialState,
} from "../reducers/TodoReducer";

const TodoContext = createContext();

export const useTodoContext = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodoContext must be used within TodoProvider");
  }
  return context;
};

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, todoInitialState);

  // Action creators avec mise à jour optimiste
  const actions = {
    addTodo: (text) => {
      dispatch({
        type: TODO_ACTIONS.ADD,
        payload: {
          id: Date.now(),
          text,
          isEditing: false,
          completed: false,
        },
      });
    },

    // TODO: Ajoutez les autres méthodes pour les actions définies dans le reducer
  };

  // Sélecteurs (computed values)
  const selectors = {
    getTodos: () => {
      switch (state.filter) {
        case "active":
          return state.todos.filter((todo) => !todo.completed);
        case "completed":
          return state.todos.filter((todo) => todo.completed);
        default:
          return state.todos;
      }
    },
  };

  const value = {
    state,
    actions,
    selectors,
  };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};
```

### Composant TodoItem

Créez le fichier : `src/components/TodoList/TodoItem.jsx`.

Le composant `TodoItem` doit :

1. afficher une tâche,
2. permettre de la cocher/décocher,
3. passer en mode édition au double-clic,
4. sauvegarder ou annuler via `Entrée`, `Échap` ou lors de la perte de focus,
5. permettre la suppression d’une tâche.

#### Préparer les props

1. Le composant reçoit une prop `todo`, contenant les informations de la tâche (id, texte, état complété, état d’édition).
2. On récupère également les actions depuis le contexte (`useTodoContext`) pour manipuler les tâches (`toggle`, `edit`, `delete`, `save`...).

#### Ajouter la case à cocher

1. Ajoutez un `<input type="checkbox">` qui reflète l’état de complétion de la tâche.
2. Utilisez `onChange` pour appeler `actions.toggleTodo(todo.id)` lors d’un clic.

#### Gérer le mode édition

1. Lorsqu’un utilisateur double-clique sur le texte, on active le mode édition avec `actions.startEdit(todo.id)`.
2. Si la tâche est en cours d’édition (`todo.isEditing`), affichez un champ texte `<input>`.
3. Sinon, affichez simplement le texte de la tâche.

#### Sauvegarde et annulation

1. Créez une fonction `handleSave` qui enregistre le texte avec `actions.saveTodo(todo.id, editText)` si le champ n’est pas vide.
2. Ajoutez une fonction `handleKeyPress` :

   - `Entrée` → sauvegarde,
   - `Échap` → annule et restaure le texte initial.

3. Utilisez `onBlur` pour sauvegarder automatiquement quand l’utilisateur quitte le champ.

#### Ajouter les actions

Ajoutez deux boutons à droite :

1. `Éditer` (si la tâche n’est pas déjà en édition),
2. `Supprimer` (`actions.deleteTodo(todo.id)`).

### Composant TodoForm

Créez le fichier : `src/components/TodoList/TodoForm.jsx`.

Le composant `TodoForm` permet d’ajouter une nouvelle tâche à la liste.

#### Préparer le state et le contexte

1. Utilisez `useState` pour créer un state local `inputText` (initialisé à une chaîne vide).
2. Récupérez les `actions` depuis le contexte avec `useTodoContext()`.

#### Gérer la soumission du formulaire

1. Créez une fonction `handleSubmit`, appelée lors de la soumission du formulaire (`onSubmit`).
2. Empêchez le rechargement de la page avec `e.preventDefault()`.
3. Vérifiez que `inputText` n’est pas vide (utilisez `trim()` pour ignorer les espaces).
4. Si le texte est valide :

   - appelez `actions.addTodo(inputText.trim())`,
   - réinitialisez `inputText` à une chaîne vide.

#### Construire le formulaire

1. Ajoutez une balise `<form>` avec l’événement `onSubmit={handleSubmit}`.
2. Ajoutez un champ texte `<input>` lié au state `inputText` :

   - `value={inputText}`,
   - `onChange={(e) => setInputText(e.target.value)}`,
   - avec `placeholder="Ajouter une nouvelle tâche..."`.

3. Ajoutez un bouton `<button type="submit">Ajouter</button>`.

   - Le bouton doit être **désactivé** (`disabled`) si `inputText.trim()` est vide.

### Composant TodoList principal

Créez le fichier : `src/components/TodoList/TodoList.jsx`.

Le composant `TodoList` est le conteneur principal de l’application Todo.
Il doit afficher :

- le titre,
- les statistiques,
- les filtres,
- le formulaire d’ajout (`TodoForm`),
- la liste des tâches (`TodoItem`).

#### Préparer le contexte

1. Récupérez depuis le contexte avec `useTodoContext()` :

   - `state` : l’état global (incluant le filtre sélectionné),
   - `actions` : les fonctions pour modifier l’état (ajouter, supprimer, filtrer, etc.),
   - `selectors` : les fonctions utilitaires pour calculer les données (todos filtrées, statistiques...).

2. Utilisez `selectors.getTodos()` pour obtenir la liste des todos filtrées.

3. Définissez `selectors.getStats()` afin de retourner un objet contenant le nombre de todos par catégories, sous la forme d’un triplet :

   - `total` : nombre total de tâches,
   - `active` : nombre de tâches actives,
   - `completed` : nombre de tâches terminées.

#### Afficher les statistiques

1. Ajoutez un bloc affichant le nombre de tâches terminées et le total.
2. Si des tâches actives restent, affichez également le nombre de tâches restantes.

   > Exemple attendu :
   > `2 / 5 tâches terminées • 3 restantes`

3. S’il n’y a **aucune tâche**, affichez un message dans une `div` avec la classe `empty-state`.

## Récupération de données depuis une API

Afin de bien séparer la logique de récupération des données, des composants et de la gestion des états, nous allons utiliser la notion de _custom hook_.
Un hook permet d’apporter à un composant fonctionnel des capacités supplémentaires (gérer un état, réagir à des changements, partager de la logique).
Vous en avez déjà utilisé :

- `useState` : pour gérer un état local.
- `useEffect` : pour déclencher des actions lors de la modification d’autres états.
- `useContext` : pour consommer un contexte global.
- `useReducer` : pour gérer un état complexe avec une logique centralisée.

Nous utiliserons l’API de mock [Todo de DummyJSON](https://dummyjson.com/docs/todos).

Nous garderons deux états distincts pour gérer les todos :

1. un premier directement lié à l’API dans le hook `useTodoApi` ;
2. un second pour le contexte, mis à jour à partir de l’état du hook par le reducer.

C’est le contexte qui fera le lien entre ces deux états, en appelant les fonctions manipulant l’API, tandis que le reducer gérera les todos locales.
Cette séparation permet également de réaliser des rollbacks en cas d’erreur.

#### Définition du hook `useTodoApi`

Créez le fichier `src/hooks/useTodoApi.js`.

1. Ajoutez les états nécessaires pour :

   - stocker les todos retournés par l’API (`todos`),
   - indiquer qu’une requête est en cours (`loading`),
   - conserver les éventuelles erreurs (`error`).

2. Définissez les fonctions asynchrones (avec `async/await`) utilisant `fetch`.

   > **Note** : l’API ne stocke pas les todos que vous ajoutez et retourne un id fictif (`255`).
   > Pour éviter les erreurs qui en découlent, adaptez les méthodes :
   >
   > - `addTodo` : remplacez l’id factice (`255`) par l’id maximum des todos locales incrémenté de 1.
   > - `updateTodo` et `deleteTodo` renverront une erreur `404` lorsqu’elles concernent une todo créée côté application. Dans ce cas, ne générez pas d’erreur supplémentaire si le code est `404`.

3. Si la réponse de l’API n’est pas `ok`, émettez une erreur personnalisée.
   Utilisez `try/catch` et `throw` pour la capturer, mettre à jour l’état `error`, puis relancer l’erreur initiale afin qu’elle puisse être interceptée par le contexte.

```js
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

  // TODO : Ajoutez les autres fonctions d'appels à l'API (voir la doc de l’API)
};
```

#### Nouvelles actions pour le reducer

Le reducer des todos doit désormais gérer de nouvelles actions :

1. `SET_LOADING` pour indiquer aux composants qu’une requête est en cours.
2. `SET_ERROR` pour transmettre un message d’erreur.

> **Note** : pensez à mettre à jour l’état initial avec les nouveaux sous-états `loading` et `error`.

#### Utilisation de `useTodoApi` dans le `TodoContext`

Maintenant que le stockage des todos est géré par l’API, il faut l’intégrer dans le contexte.

1. Importez le hook.

2. Récupérez les différents états et fonctions :

   ```js
   const {
     todos: apiTodos,
     loading: apiLoading,
     error: apiError,
     addTodo,
     updateTodo,
     deleteTodo,
     refetch,
   } = useTodoApi();
   ```

3. Intégrez les appels de l’API dans les fonctions de manipulation des todos.
   Utilisez les nouvelles actions pour indiquer quand :

   - un appel est lancé et terminé (`SET_LOADING`),
   - une erreur se produit (`SET_ERROR`).

   En cas d’erreur, réalisez un rollback des todos du contexte à partir de celles du hook `useTodoApi`.
   Pensez également à réinitialiser l’état `error` lors de chaque nouvelle opération.

#### Affichage du chargement et des erreurs dans le composant `TodoForm`

1. Ajoutez une `div` avec la classe `form-status`.
2. Si l’état du contexte indique qu’une requête est en cours, affichez un `<span>` avec un message dédié.
3. Si l’état `error` du contexte n’est pas `null`, affichez ce message dans un autre `<span>`.

## Ajout de l'internationalisation

Pour ajouter la gestion des langues étrangères, nous utiliserons la librairie
[lingui](https://lingui.dev/introduction) (lisez l’introduction, elle donne un bon aperçu de son utilité), qui s'appuie sur [GNU gettext](https://www.gnu.org/software/gettext/manual/html_node/index.html).

Lingui permet de gérer, en plus des langues, les pluriels ainsi que les formats de dates et de nombres.

**Gettext** facilite la traduction des logiciels en séparant le code des textes. Les fichiers **.po** associent une chaîne originale (`msgid`) à sa traduction (`msgstr`), ce qui simplifie le travail des traducteurs.

Exemple :

```po
msgid "File not found"
msgstr "Fichier introuvable"
```

Ainsi, le même programme peut être utilisé partout dans le monde, sans modifier le code source.

### Setup

1. Installation des paquets :

   ```bash
   yarn add @lingui/react @lingui/core @lingui/cli
   yarn add --dev @lingui/babel-plugin-lingui-macro @lingui/vite-plugin
   ```

2. Ajout du fichier de configuration `lingui.config.js` :

   ```js
   import { defineConfig } from "@lingui/cli";

   export default defineConfig({
     sourceLocale: "fr",
     locales: ["fr", "en"],
     catalogs: [
       {
         path: "<rootDir>/src/locales/{locale}/messages",
         include: ["src"],
       },
     ],
   });
   ```

3. Ajout du plugin Lingui à Vite :

   Remplacez le contenu du fichier `vite.config.js` par ceci :

   ```js
   import { defineConfig } from "vite";
   import react from "@vitejs/plugin-react";
   import { lingui } from "@lingui/vite-plugin";

   export default defineConfig({
     plugins: [
       react({
         babel: {
           plugins: ["@lingui/babel-plugin-lingui-macro"],
         },
       }),
       lingui(),
     ],
   });
   ```

4. Ajout des raccourcis suivants dans `package.json` :

   ```json
   {
     "scripts": {
       "extract": "lingui extract",
       "compile": "lingui compile"
     }
   }
   ```

5. Exécutez `yarn run extract`.
   Vous devriez obtenir :

   ```bash
   yarn run v1.22.22
   $ lingui extract
   ✔
   Catalog statistics for src/locales/{locale}/messages:
   ┌─────────────┬─────────────┬─────────┐
   │ Language    │ Total count │ Missing │
   ├─────────────┼─────────────┼─────────┤
   │ fr (source) │ 0           │ -       │
   │ en          │ 0           │ 0       │
   └─────────────┴─────────────┴─────────┘
   ```

   Le dossier `src/locales` devrait maintenant exister, avec un sous-dossier pour chaque langue définie dans la configuration.

6. Créez le fichier `src/i18n.js` et ajoutez :

   ```js
   import { i18n } from "@lingui/core";
   import { I18nProvider } from "@lingui/react";

   export async function activate(locale) {
     const { messages } = await import(`./locales/${locale}/messages.po`);

     i18n.load(locale, messages);
     i18n.activate(locale);
   }

   export { i18n, I18nProvider };
   ```

7. Intégrez l’application dans le provider i18n (`src/main.jsx`) :

   ```jsx
   import { StrictMode } from "react";
   import { createRoot } from "react-dom/client";
   import "./index.css";
   import App from "./App.jsx";
   import { i18n, I18nProvider, activate } from "./i18n";

   activate("fr");

   createRoot(document.getElementById("root")).render(
     <StrictMode>
       <I18nProvider i18n={i18n}>
         <App />
       </I18nProvider>
     </StrictMode>,
   );
   ```

### Utilisation

Lingui fournit pour l’i18n :

1. Le hook [`useLingui`](https://lingui.dev/ref/react#uselingui)
2. Le composant [`Trans`](https://lingui.dev/ref/react#trans)
3. Le composant [`Plurals`](https://lingui.dev/ref/react#plurals)

Vous trouverez des exemples d’utilisation sur la page [Lingui React](https://lingui.dev/ref/react) pour commencer à traduire votre site.

Une fois la première traduction ajoutée, exécutez la commande :

```bash
yarn run extract
```

Vous pouvez maintenant éditer la traduction en anglais dans
`src/locales/en/messages.po`.

Une fois terminé, exécutez :

```bash
yarn run compile
```

Puis modifiez la langue par défaut dans `main.jsx` pour voir la traduction.

> **Note :** vous verrez également que le code de langue principal de la page a changé.

## React Router

### Introduction

React Router permet de structurer une application React comme un véritable site web, avec plusieurs pages reliées par des URLs, tout en conservant les avantages d’une SPA (rapide, sans rechargement complet).

#### Sans React Router :

- Une application React de base ne gère pas nativement les URLs.
- Tout le contenu s’affiche dans une seule page (`index.html`), sans séparation logique.
- Impossible d’avoir une vraie navigation entre `/home`, `/about`, `/contact` sans recharger entièrement la page.

#### Avec React Router :

1. **Navigation multi-pages (sans rechargement)**
   → Permet de créer des applications avec plusieurs vues (accueil, profil, tableau de bord, etc.), tout en restant une SPA.

2. **Gestion des URLs**
   → Chaque écran peut être associé à une URL (`/`, `/about`, `/products/:id`), ce qui rend l’application partageable et navigable comme un site classique.

3. **Expérience utilisateur fluide**
   → La navigation se fait côté client, donc **rapide** (aucun rechargement complet du navigateur).

4. **Outils pratiques** :

   - `<Routes>` et `<Route>` pour définir les pages.
   - `<Link>` et `<NavLink>` pour naviguer de manière déclarative.
   - `useNavigate()` et `useParams()` pour naviguer et lire les paramètres d’URL de manière impérative.
   - Gestion des routes imbriquées, dynamiques, protégées, etc.

### Installation et mise en place

1. **Installation**

   ```bash
   yarn add react-router
   ```

2. **Ajout du contexte**
   Encapsulez l’application (ainsi que vos autres contextes existants) dans un `HashRouter`, dans `src/main.jsx`.

   > ⚠️ **Note importante**
   > En temps normal, il est recommandé d’utiliser `BrowserRouter`, qui repose sur l’[History API](https://developer.mozilla.org/fr/docs/Web/API/History_API) pour gérer l’historique de navigation (idéal pour une SPA).
   > Cependant, notre application étant déployée sur une page GitLab, ce router ne fonctionne pas correctement à cause du système interne de routage de GitLab, qui redirige vers sa propre page 404.
   > Pour contourner ce problème, nous utiliserons donc `HashRouter`, qui gère la navigation via un `#` dans l’URL (ex. `<URL>/#home`).

   ```jsx
   import { StrictMode } from "react";
   import { createRoot } from "react-dom/client";
   import App from "./App.jsx";
   import { i18n, I18nProvider, activate } from "./i18n";
   import { HashRouter } from "react-router";

   activate("en");

   createRoot(document.getElementById("root")).render(
     <StrictMode>
       <HashRouter>
         <I18nProvider i18n={i18n}>
           <App />
         </I18nProvider>
       </HashRouter>
     </StrictMode>,
   );
   ```

3. **Centralisation des chemins**
   Créez le fichier `src/paths.js` pour stocker vos routes dans un objet :

   ```js
   export const PATHS = {
     TODOS: {
       id: "todos",
       href: "/todos",
     },
     HOME: {
       id: "home",
       href: "/home",
     },
   };
   ```

   > Cela facilitera les modifications futures.

4. **Ajout de la première route dans `App.jsx`**

   ```jsx
   <Routes>
     <Route path={PATHS.TODOS.href} element={<TodoList />} />
     {/* Redirection de la racine vers /todos */}
     <Route path="/" element={<Navigate to={PATHS.TODOS.href} replace />} />
   </Routes>
   ```

   > N’oubliez pas d’importer `Routes`, `Route` et `Navigate`.

### Création de la page d’erreur 404

1. Créez le dossier `src/components/ErrorPages` et définissez le composant `PageNotFound`.

2. Ajoutez ensuite une nouvelle route dans `App.jsx` avec le chemin `/*`.

   > ⚠️ Cette route doit toujours être placée en dernière position.

3. Testez en entrant un chemin aléatoire dans l’URL précédé d’un `#` (ex. `#fddqsjqms`).

## Ajout d’un header avec menu de navigation et bouton de sélection de la langue

Créez les composants suivants :

- `Header`
- `LangSelector`, qui permet de changer la langue du site. Utilisez les
  fonctions définies dans `src/i18n.js`.
- `Navbar`, qui intégrera des liens `NavLink` fournis par `react-router`.
  Elle doit respecter les bonnes pratiques d’accessibilité (navigation au clavier et rôles WCAG) conformément au [pattern MenuBar](https://www.w3.org/WAI/ARIA/apg/patterns/menubar/).

  1. Lien vers les tâches
  2. Lien vers les tâches archivées (vue à créer)

## Création de la barre de menu et gestion des événements clavier

- Créer une barre de navigation accessible avec React
- Gérer les états et les événements clavier
- Implémenter des menus déroulants
- Utiliser les hooks React (`useState`, `useRef`, `useEffect`)
- Appliquer les bonnes pratiques d’accessibilité

### Structure générale

```
Navbar (composant principal)
├── RegularMenuItem (élément de menu simple)
├── DropdownMenuItem (élément avec sous-menu)
└── DropDownMenu (menu déroulant)
```

### Implémentation de la navigation au clavier

Le composant React `Navbar` ci-dessous est fonctionnel, mais **la navigation clavier n’est pas encore implémentée**.
Complétez les fonctions `handleKeyDown` et `handleSubmenuKeyDown` pour rendre la navbar totalement accessible au clavier.

#### 📋 Code de base fourni

```javascript
import React, { useState, useRef, useEffect } from "react";
import { ArchiveX, ChevronDown, ListCheck } from "lucide-react";
import { msg } from "@lingui/macro";
import "./Navbar.css";
import { useLingui } from "@lingui/react";
import { NavLink } from "react-router";
import { PATHS } from "../../Paths";

function RegularMenuItem({ item, handleKeyDown }) {
  return (
    <NavLink
      data-item-id={item.id}
      to={item.href}
      className="navbar-link"
      role="menuitem"
      onKeyDown={(e) => handleKeyDown(e, item.id, false)}
    >
      <item.icon className="navbar-icon" />
      {item.label}
    </NavLink>
  );
}

function DropdownMenuItem({
  handleSubmenuKeyDown,
  handleKeyDown,
  activeDropdown,
  setActiveDropdown,
  item,
}) {
  return (
    <>
      <button
        data-item-id={item.id}
        className="navbar-button"
        role="menuitem"
        aria-haspopup="true"
        aria-expanded={activeDropdown === item.id}
        onKeyDown={(e) => handleKeyDown(e, item.id, true)}
        onClick={() =>
          setActiveDropdown(activeDropdown === item.id ? null : item.id)
        }
        onMouseEnter={() => setActiveDropdown(item.id)}
      >
        <item.icon className="navbar-icon" />
        {item.label}
        <ChevronDown
          className={`navbar-chevron ${activeDropdown === item.id ? "navbar-chevron--rotated" : ""}`}
        />
      </button>

      {activeDropdown === item.id && (
        <DropDownMenu
          handleSubmenuKeyDown={handleSubmenuKeyDown}
          setActiveDropdown={setActiveDropdown}
          item={item}
        />
      )}
    </>
  );
}

function DropDownMenu({ handleSubmenuKeyDown, setActiveDropdown, item }) {
  return (
    <div
      data-submenu={item.id}
      className="navbar-dropdown"
      role="menu"
      aria-orientation="vertical"
      aria-labelledby={`menu-button-${item.id}`}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <div className="navbar-dropdown-content">
        {item.children.map((child, index) => (
          <NavLink
            key={child.id}
            data-submenu-index={index}
            to={child.href}
            className="navbar-dropdown-item"
            role="menuitem"
            onKeyDown={(e) =>
              handleSubmenuKeyDown(e, item.id, item.children, index)
            }
          >
            {child.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const menubarRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const { _ } = useLingui();

  // Configuration des éléments de navigation

  const navItems = [
    {
      ...PATHS.HOME,
      icon: Home,
      label: _(msg`Accueil`),
    },
    {
      ...PATHS.TODOS,
      icon: ListCheck,
      label: _(msg`Tâches`),
      children: [
        {
          ...PATHS.TODOS,
          label: _(msg`Tâches`),
        },
        {
          ...PATHS.ARCHIVES,
          label: _(msg`Tâches archivées`),
        },
      ],
    },
  ];
  // ⚠️ À COMPLÉTER : Navigation clavier principale
  const handleKeyDown = (event, itemId, hasChildren = false) => {
    // TODO: Implémentez la logique de navigation clavier
    // Gérer : ArrowRight, ArrowLeft, ArrowDown, Enter, Space, Escape
    console.log("TODO: Implémenter handleKeyDown", {
      event,
      itemId,
      hasChildren,
    });
  };

  // ⚠️ À COMPLÉTER : Navigation clavier dans les sous-menus
  const handleSubmenuKeyDown = (event, parentId, children, currentIndex) => {
    // TODO: Implémentez la logique de navigation dans les sous-menus
    // Gérer : ArrowDown, ArrowUp, ArrowLeft, Escape, Tab
    console.log("TODO: Implémenter handleSubmenuKeyDown", {
      event,
      parentId,
      children,
      currentIndex,
    });
  };

  // Fermeture des menus au clic extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menubarRef.current && !menubarRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
      if (
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        !event.target.closest('[aria-label="Toggle menu"]')
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <div className="navbar-container">
        <div
          ref={menubarRef}
          className="navbar-menubar"
          role="menubar"
          aria-label="Main menu"
        >
          {navItems.map((item) => (
            <div key={item.id} className="navbar-item">
              {item.children ? (
                <DropdownMenuItem
                  handleKeyDown={handleKeyDown}
                  handleSubmenuKeyDown={handleSubmenuKeyDown}
                  item={item}
                  activeDropdown={activeDropdown}
                  setActiveDropdown={setActiveDropdown}
                />
              ) : (
                <RegularMenuItem item={item} handleKeyDown={handleKeyDown} />
              )}
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
}
```

#### 1. Fonction `handleKeyDown`

Cette fonction doit gérer la navigation dans le menu principal.

**Comportements attendus :**

| Touche             | Comportement                                                     |
| ------------------ | ---------------------------------------------------------------- |
| `ArrowRight`       | Aller à l’élément de menu suivant                                |
| `ArrowLeft`        | Aller à l’élément de menu précédent                              |
| `ArrowDown`        | Si l’élément a un sous-menu : l’ouvrir et mettre le focus dessus |
| `Enter` ou `Space` | Si l’élément a un sous-menu : ouvrir/fermer le dropdown          |
| `Escape`           | Fermer tous les dropdowns                                        |

**Indices pour l’implémentation :**

1. Trouver l’élément courant :

   ```javascript
   const currentIndex = navItems.findIndex((item) => item.id === itemId);
   ```

2. Gérer la navigation circulaire :

   ```javascript
   const nextIndex = currentIndex < navItems.length - 1 ? currentIndex + 1 : 0;
   ```

3. Donner le focus au prochain élément :

   ```javascript
   const nextItem = menubarRef.current?.querySelector(
     `[data-item-id="${navItems[nextIndex].id}"]`,
   );
   nextItem?.focus();
   ```

4. Donner le focus au premier élément d’un sous-menu :

   ```javascript
   setTimeout(() => {
     const firstSubmenuItem = document.querySelector(
       `[data-submenu="${itemId}"] [role="menuitem"]:first-child`,
     );
     firstSubmenuItem?.focus();
   }, 0);
   ```

#### 2. Fonction `handleSubmenuKeyDown`

Cette fonction doit gérer la navigation **à l’intérieur des sous-menus**.

##### Comportements attendus :

| Touche                  | Comportement                                                |
| ----------------------- | ----------------------------------------------------------- |
| `ArrowDown`             | Aller à l’élément suivant du sous-menu (circulaire)         |
| `ArrowUp`               | Aller à l’élément précédent du sous-menu (circulaire)       |
| `ArrowLeft` ou `Escape` | Fermer le sous-menu et redonner le focus à l’élément parent |
| `Tab`                   | Fermer le sous-menu et laisser la navigation tabulaire agir |

##### Indices pour l’implémentation :

1. Navigation verticale :

   ```javascript
   const nextIndex = currentIndex < children.length - 1 ? currentIndex + 1 : 0;
   const nextItem = document.querySelector(
     `[data-submenu="${parentId}"] [data-submenu-index="${nextIndex}"]`,
   );
   ```

2. Retourner le focus à l’élément parent :

   ```javascript
   const parentItem = menubarRef.current?.querySelector(
     `[data-item-id="${parentId}"]`,
   );
   parentItem?.focus();
   ```

> 🚫 **Erreurs courantes à éviter**
>
> 1. Oublier `event.preventDefault()` → Les flèches déplacent la page
> 2. Ne pas gérer la circularité → erreurs en dépassant les limites
> 3. Mauvais sélecteurs CSS → focus au mauvais endroit
> 4. Oublier de fermer les dropdowns → menus laissés ouverts
> 5. Oublier `setTimeout` → focus sur un élément pas encore rendu

---

#### Structure suggérée pour `handleKeyDown`

```javascript
const handleKeyDown = (event, itemId, hasChildren = false) => {
  const items = navItems;
  const currentIndex = items.findIndex((item) => item.id === itemId);

  switch (event.key) {
    case "ArrowRight":
      event.preventDefault();
      // Navigation vers l’élément suivant
      break;

    case "ArrowLeft":
      event.preventDefault();
      // Navigation vers l’élément précédent
      break;

    case "ArrowDown":
      if (hasChildren) {
        event.preventDefault();
        // Ouvrir le dropdown et focus sur le premier élément
      }
      break;

    case "Enter":
    case " ":
      if (hasChildren) {
        event.preventDefault();
        // Basculer l’état du dropdown
      }
      break;

    case "Escape":
      // Fermer tous les dropdowns
      break;
  }
};
```

## Création du composant `ArchivedTaskList`

Créez le composant `ArchivedTaskList`, qui affichera les tâches archivées et permettra de les restaurer.

## Points clés à retenir

- **Composants** : structure hiérarchique claire et responsabilités bien définies
- **Props** : flux de données unidirectionnel (parent → enfant)
- **State** : gérer l’état au niveau approprié (local vs global)
- **Context** : éviter le “prop drilling” pour les données globales
- **useEffect** : gérer les effets de bord (API, subscriptions, etc.)
- **Hooks personnalisés** : favoriser la réutilisabilité et la séparation des préoccupations
