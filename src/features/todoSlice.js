import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    todos:[]
};

const todoSlice = createSlice({
    name: "todos",
    initialState,
    reducers:{
        addTask:(state,action) => {
            state.todos.push({
                id:Date.now(),
                title:action.payload,
                completed:false
            })
        },

        deleteTask:(state,action) => {
            state.todos = state.todos.filter(todo=>todo.id !== action.payload)
        },
        updateTask:(state,action) => {
            const { id,title } = action.payload
            const todo =  state.todos.find(todo=>todo.id === id);
            if(todo){
                todo.title = title;
            }
        },
        completeTask:(state,action) => {
            const todo = state.todos.find(todo=>todo.id === action.payload);
            if(todo){
                todo.completed=!todo.completed;
            }
        }
    }
});

export const { addTask, deleteTask, updateTask, completeTask } = todoSlice.actions;
export default todoSlice.reducer;