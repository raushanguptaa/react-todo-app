import { useEffect, useState } from 'react'
import './App.css'
function App() {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState(()=>{
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });


//save to local Storage
  useEffect(()=>{
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  //add task
  const addTask = ()=>{
    if(task.trim() === "") return;
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text: task,
        completed: false,
      },
    ]);
    setTask("");
  };

  //Delete task
  const deleteTask = (id) =>{
    setTodos(todos.filter((todo)=> todo.id !== id));
  };

  //toggle complete
  const toggleComplete = (id)=>{
    const updateTodos = todos.map((todo)=> todo.id === id ? {...todo, completed: !todo.completed} : todo
  );


  //after checked task (completed task) go down 
  updateTodos.sort((a, b) => a.completed - b.completed);

  setTodos(updateTodos);
  };
  //move the task up
  const moveUp = (index)=>{
    if(index === 0)return;
    const updatedTodos = [...todos];
    [updatedTodos[index], updatedTodos[index -1]] = [
      updatedTodos[index -1],
      updatedTodos[index],
    ];

    setTodos(updatedTodos);
  };

  //move the task down
  const moveDown = (index)=>{
    if(index === todos.length -1) return;
    const updatedTodos = [...todos];

     [updatedTodos[index], updatedTodos[index +1]] = [
      updatedTodos[index +1],
      updatedTodos[index],
    ];

    setTodos(updatedTodos);

  };

  //showing  completed tasks
  const completedTasks = todos.filter(
    (todo)=> todo.completed
  ).length;

  const pendingTasks = todos.length - completedTasks;
  

  return (
      <div className='min-h-screen bg-zinc-900 flex justify-center items-center'>
        <div className='w-full max-w-md bg-zinc-800 p-6 rounded-3xl shadow-2xl'>
            <h1 className='text-4xl font-bold text-center text-white mb-6'>
              Todo App
              </h1>
            <div className=' flex gap-2 mb-5'>
              <input
              type='text'
              placeholder='Enter a task..'
              value={task}
              onChange={(e)=>setTask(e.target.value)}
              className='flex-1 p-3 rounded-xl bg-zinc-700 text-white outline-none'
              />

            <button onClick={addTask}
            className='bg-indigo-500 hover:bg-indigo-600 px-5 rounded-xl text-white font-semibold transition-all'>
              Add
            </button>
             </div>
            <div className=' flex justify-center gap-3 mb-5'>
               <div className='bg-yellow-500 text-black px-4 py-2 rounded-xl font-semibold shadow-md'>
                Pending : {pendingTasks}
                </div> 
              <div className=' bg-gray-900  text-white px-4 py-2 rounded-xl font-semibold shadow-md'>
                Completed: {completedTasks}
              </div>
            </div>
            {todos.length === 0 && (<p className='text-center text-zinc-400'> 
              No tasks yet 🚀
              </p>)}

            <div className='space-y-3'>
              {todos.map((todo, index)=>(
                <div key={todo.id}
                className='bg-zinc-700 p-4 rounded-2xl flex items-center justify-between shadow-lg hover:scale-[1.02] transition-all duration-300'>
                  <div className='flex items-center gap-3'>
                      <input type="checkbox"
                      checked={todo.completed}
                      onChange={()=> toggleComplete(todo.id)}
                      className='w-5 h-5 accent-green-500' />

                      <p className={`text-white text-lg break-all
                        ${todo.completed ? "line-through opacity-50" : ""}`}>
                          {todo.text}
                        </p>
                  </div>
                  <div className='flex gap-2'>
                    <button onClick={()=> moveUp(index)}
                      className='bg-blue-500 hover:bg-blue-600 p-2 rounded-lg text-white'>
                          👆
                    </button>

                    <button onClick={()=> moveDown(index)}
                      className='bg-purple-500 hover:bg-purple-600 p-2 rounded-lg text-white'>
                          👇
                    </button>

                    <button onClick={()=>deleteTask(todo.id)}
                    className='bg-red-500 hover:bg-red-600 p-2 rounded-lg text-white'>
                      🗑️
                    </button>

                  </div>

                </div>
              ))}
            </div>

        </div>
      </div>

  )
}

export default App
