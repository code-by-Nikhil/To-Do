import React, { useState } from 'react'
import Todos from './Todos';
import { useDispatch } from 'react-redux';
import { addTask } from '../features/todoSlice';

export default function Home() {

    const [task,setTask] = useState("");
    const dispatch = useDispatch();

    const handleSubmit = (e)=>{
        e.preventDefault();
        if(!task){
            alert("Task cannot be empty")
            return;
        }
        else
            dispatch(addTask(task));
            setTask("");
    }

  return (
    <div className='h-screen text-center flex flex-col place-items-center justify-center'>
        <div className='bg-yellow-300 rounded-md shadow-xl p-7'>

            <h1 className='text-4xl font-bold mb-5'>To Do</h1>

            <form className='m-3 mb-6' onSubmit={handleSubmit}>
                <input className='bg-white ps-3 rounded-md' type="text" placeholder='Add a task' value={task} onChange={(e)=>setTask(e.target.value)}/>
                <button className='bg-gray-500 text-white font-semibold  rounded-md px-4 shadow-xl cursor-pointer hover:bg-gray-400 transition-all duration-400' type='submit'>Add</button>
            </form>
        </div>
        <div className='mt-6 flex flex-col place-items-center w-[90%] p-5'>
            <Todos />
        </div>
    </div>
  )
}
