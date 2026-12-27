export const initialState = {
     todos: [
       { id: 1, text: "Todo 1", isEditing: false, completed: true, loading: false, error: null, archived: false },
       { id: 2, text: "Todo 2", isEditing: false, completed: false, loading: false, error: null, archived: false },
       { id: 3, text: "Todo 3", isEditing: false, completed: false, loading: false, error: null, archived: false },
     ],
     filter: "all", // all, active, completed
};

