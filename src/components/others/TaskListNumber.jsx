import React from 'react'

function TaskListNumber({data}) {
  return (
    <div className=' mt-10 flex justify-between gap-5 screen'>
        <div className=' rounded-xl w-[45%] bg-red-400 py-6 px-9'>
            <h2 className='text-3xl font-bold'>{data.taskNumbers.newTask}</h2>
            <h3 className='text-xl font-medium'>New Task</h3>
        </div>  

         <div className=' rounded-xl w-[45%] bg-blue-400 py-6 px-9'>
            <h2 className='text-3xl font-bold'>{data.taskNumbers.completed}</h2>
            <h3 className='text-xl font-medium'>Completed Task</h3>
        </div>  


         <div className=' rounded-xl w-[45%] bg-green-400 py-6 px-9'>
            <h2 className='text-3xl font-bold'>{data.taskNumbers.active}</h2>
            <h3 className='text-xl font-medium'>Accepted Task</h3>
        </div>  


         <div className=' rounded-xl w-[45%] bg-purple-400 py-6 px-9'>
            <h2 className='text-3xl font-bold'>{data.taskNumbers.failed}</h2>
            <h3 className='text-xl font-medium'>Failed Task</h3>
        </div>   
    </div>

       
  )
}

export default TaskListNumber