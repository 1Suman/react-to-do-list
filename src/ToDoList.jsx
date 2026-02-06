import React, { useState } from 'react'
function ToDoList(){

    const[tasks, setTasks] = useState([]);
    const [newTask, setNewTask]= useState("");

    function handleInputChange(event){
        setNewTask(event.target.value);
    }

    function addTask(){
        if(newTask.trim() !== ""){
        setTasks(t => [...tasks, newTask]);
        setNewTask("");
        }
        
    }

    function deleteTask(index){
        const updateTasks = tasks.filter((element, i) => i!== index);
        setTasks(updateTasks);
    }


    function moveTaskUP(index) {
  setTasks(prevTasks => {
    if (index === 0) return prevTasks;

    const updatedTasks = [...prevTasks];
    [updatedTasks[index], updatedTasks[index - 1]] =
    [updatedTasks[index - 1], updatedTasks[index]];

    return updatedTasks;
  });
}


    function moveTaskDown(index) {
  setTasks(prevTasks => {
    if (index === prevTasks.length - 1) return prevTasks;

    const updatedTasks = [...prevTasks];
    [updatedTasks[index], updatedTasks[index + 1]] =
    [updatedTasks[index + 1], updatedTasks[index]];

    return updatedTasks;
  });
}

    return(
        <div className='to-do-list'>
            <h1>To Do List</h1>

            <div>
                <input 
                type='text'
                placeholder='Enter a task...'
                value={newTask}
                onChange={handleInputChange}/>
                <button
                className='add-button'
                onClick={addTask}>
                Add</button>
            </div>
            <ol>
                {tasks.map((task, index) =>
                <li key={index}>
                    <span className='text'>{task}</span>
                    <button
                    className='delete-button'
                    onClick={() => deleteTask(index)}>
                    Delete</button>
                    <button
                    className='move-button'
                    onClick={() => moveTaskUP(index)}>
                    move up</button>
                    <button
                    className='move-button'
                    onClick={() => moveTaskDown(index)}>
                    move down</button>
                </li>
                )}
            </ol>
        </div>
    );
}

export default ToDoList