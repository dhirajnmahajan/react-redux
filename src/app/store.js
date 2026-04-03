import { configureStore } from "@reduxjs/toolkit";
import todoReducer from '../fetaures/todo/todoSlice'


export const store = configureStore({
    reducer: todoReducer
})   