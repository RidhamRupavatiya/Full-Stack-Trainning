import React, { useState, useEffect } from 'react'
import { apiFetch } from '../protectedRoutes/auth';
import { data } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Search  } from "lucide-react";


const Todos = () => {

  const url = "http://127.0.0.1:8000/api/todos/";

  const [tasks, setTasks] = useState([])
  const [inputValue, setInputValue] = useState('')

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchTask()
  },[search,page]);

  // dispaly task
  const fetchTask = async () => {
    try {
      const response = await apiFetch(`http://127.0.0.1:8000/api/todos/?search=${search}&page=${page}`, {
        method: "GET",
      });
  
      if (!response || !response.ok) {
        throw new Error("Failed to fetch tasks");
      }
  
      const data = await response.json();
      setTasks(data.todos);
      setTotalPages(data.total_pages);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

   // delete task
   const deleteTask = async (taskId) => {
    const token = localStorage.getItem('access');
    try {
      const response = await apiFetch(url + `delete/${taskId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
      });
  
      if (!response.ok) {
        throw new Error('Failed to delete task');
      }
  
      const data = await response.json();
      // Filter out the deleted task from the current tasks
      const updatedTasks = tasks.filter((task) => task.id !== taskId);
      setTasks(updatedTasks);  // Update state with the new task list
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  // add task
  const addTask = async () => {
    const token = localStorage.getItem('access');
    try {
      if (inputValue.trim() !== '') {
        const response = await apiFetch(url + 'add', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({ title: inputValue, completed: false }),
        });
  
        if (!response.ok) {
          throw new Error('Failed to add task');
        }
  
        const data = await response.json();
        setTasks((prevTasks) => [...prevTasks, data]);
        setInputValue('');
      }
    } catch (error) {
      console.error('Error posting data:', error);
    }
  };

   // edit complete
   const editTask = async (taskId, newTitle) => {
    const token = localStorage.getItem('access');
    try {
      const taskToUpdate = tasks.find((task) => task.id === taskId);
  
      if (taskToUpdate) {
        const updatedData = {
          completed: !taskToUpdate.completed,
          title: newTitle || taskToUpdate.title,  // If newTitle is provided, update it, otherwise keep existing title
        };
  
        const response = await apiFetch(url + `edit/${taskId}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify(updatedData),
        });
  
        if (!response.ok) {
          throw new Error('Failed to edit task');
        }
  
        const data = await response.json();
        // Update the task list in state after receiving updated task
        const updatedTasks = tasks.map((task) =>
          task.id === taskId
            ? { ...task, completed: data.completed, title: data.title }
            : task
        );
        setTasks(updatedTasks);  // Update state with the new task list
      }
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  return (
    <div className="container">
        <div className="todo-app">
            <div className="app-title">
                <h2>To-do app</h2>
                <i className="fa-solid fa-book-bookmark"></i>
            </div>
            <input 
              type="text" 
              placeholder="Search..." 
              value={search} 
              onChange={(e) => setSearch(e.target.value)} 
              className="border border-gray-400 rounded-md p-2"
            />
            <div className="row">
                <input 
                  type="text" 
                  id="input-box" 
                  placeholder="add your tasks"
                  value={inputValue}
                  onChange={e=>setInputValue(e.target.value)}
                />
                <button onClick={addTask}>Add</button>
            </div>
            <ul id="list-container">
              {
                tasks.map(task => (
                  <li key={task.id}
                    className = {task.completed ? "checked" : ''}
                  >
                    <i onClick = {()=> editTask(task.id)}>{ task.completed ? <del>{task.title}</del> : task.title }</i>
                    <div className='icon-container'>
                    <span class="delete-icon" onClick={(e)=> {
                      e.stopPropagation();
                      deleteTask(task.id)
                    }}> X </span>
                    </div>
                </li> 
                ))
              }
            </ul>
            {/* Pagination Controls */}
      <div className="flex justify-center items-center gap-2 mt-4">
        {/* Prev Button */}
        <button 
          className={`px-3 py-2 flex items-center gap-1 text-white rounded-lg ${page === 1 ? "bg-gray-300 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"}`} 
          onClick={() => setPage(page - 1)} 
          disabled={page === 1}
        >
          <ChevronLeft size={16} /> Prev
        </button>

        {/* Page Numbers */}
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            className={`px-3 py-2 rounded-lg ${page === index + 1 ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
            onClick={() => setPage(index + 1)}
          >
            {index + 1}
          </button>
        ))}

        {/* Next Button */}
        <button 
          className={`px-3 py-2 flex items-center gap-1 text-white rounded-lg ${page === totalPages ? "bg-gray-300 cursor-not-allowed" : "bg-blue-500 hover:bg-blue-600"}`} 
          onClick={() => setPage(page + 1)} 
          disabled={page === totalPages}
        >
          Next <ChevronRight size={16} />
        </button>
      </div>

        </div>
    </div>
  )
}

export default Todos