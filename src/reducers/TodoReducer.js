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

        case TODO_ACTIONS.UPDATE:
         return {
            ...state,
            todos: state.todos.map(
            (todo) =>
                todo.id === action.payload.id
                ? { ...todo, ...action.payload }
                : todo
            ),
        };

        case TODO_ACTIONS.DELETE:
            return {
                ...state,
                todos: state.todos.filter(
                    (todo) => 
                        (todo.id !== action.payload.id)
                ),
            
        };

        case TODO_ACTIONS.TOGGLE:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, completed: !todo.completed }
            : todo
        ),
      };

    case TODO_ACTIONS.START_EDIT:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, isEditing: true }
            : { ...todo, isEditing: false }
        ),
      };

    case TODO_ACTIONS.CANCEL_EDIT:
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload.id
            ? { ...todo, isEditing: false }
            : todo
        ),
      };

    case TODO_ACTIONS.SET_FILTER:
      return {
        ...state,
        filter: action.payload,
      };

    default:
      return state;
    }
   };