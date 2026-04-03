import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
    todos: [{ id: 1, text: "Hello World" }]
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        // add todo
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo)
        },
        // update todo
        updateTodo: (state, action) => {
            // console.log(action.payload);
            const { id, text } = action.payload

            const updatingTodo = state.todos.find((todo) => todo.id === id)

            if (updatingTodo) {
                updatingTodo.text = text
            }

        },

        // delete todo
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        }

    }
})

export const { addTodo, updateTodo, removeTodo } = todoSlice.actions

export default todoSlice.reducer