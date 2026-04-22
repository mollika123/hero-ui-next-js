import { AddTasks } from '@/components/AddTasks';
import TasksCard from '@/components/TasksCard';
import { createATask } from '@/lib/actions';
import { getTasks } from '@/lib/tasks';
import Link from 'next/link';
import React from 'react';

const TasksPage = async () => {
  const tasks = await getTasks();
  console.log('tasks',tasks);
  return (
    <div>
      <h2>Tasks:{tasks.length}</h2> 
     
      <AddTasks createATask={createATask}></AddTasks>
      <Link href="/tasks/new">
      <button variant="secondary">Add Task</button>
      </Link>
      <div className='gap-4 grid grid-cols-3 pt-5'>


        {
          tasks.map(task=><TasksCard key={task.id} task={task}></TasksCard>)
        }
      </div>
    </div>
  );
};

export default TasksPage;