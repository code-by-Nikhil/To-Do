import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { completeTask, deleteTask, updateTask } from '../features/todoSlice';

export default function Todos() {

    const todos = useSelector((state)=>state.todos.todos);
    const dispatch = useDispatch();

    const handleUpdate = (todo) => {
       const newTitle = prompt("Edit task:", todo.title);
       if (newTitle && newTitle.trim() !== "") {
            dispatch(updateTask({ id: todo.id, title: newTitle }));
       };
    }
    
  return (
    <ul>
        {todos.map((todo)=>
            <li key={todo.id} className='shadow-xl bg-amber-50 p-3 m-3 flex gap-4 rounded-md'>
                <span className={`cursor-pointer ${ todo.completed ? "line-through text-gray-300" : ""} `} onClick={()=>dispatch(completeTask(todo.id))}>
                    {todo.title}
                </span>

                <button className='bg-blue-500 cursor-pointer rounded-md px-2' onClick={()=>handleUpdate(todo)}>Update</button>
                <button className='bg-red-500 cursor-pointer rounded-md px-2' onClick={()=>dispatch(deleteTask(todo.id))}>Delete</button>
            </li>)}
    </ul>
  )
}

