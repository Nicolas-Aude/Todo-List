export const initialState = {
     todos: [
       { id: 1, text: "Todo 1", isEditing: false, completed: true },
       { id: 2, text: "Todo 2", isEditing: false, completed: false },
       { id: 3, text: "Todo 3", isEditing: false, completed: false },
     ],
     filter: "all", // all, active, completed
};

