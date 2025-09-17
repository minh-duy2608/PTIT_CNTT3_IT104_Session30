import React, { useState } from 'react';
import axios from 'axios';

interface Task {
  id: number;
  name: string;
  completed: boolean;
}

interface AddTodoProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

function AddTodo({ tasks, setTasks }: AddTodoProps) {
  const [newTask, setNewTask] = useState('');

  const API_URL = 'http://localhost:8000/tasks';

  const addTask = async () => {
    if (!newTask.trim()) {
      alert('Tên công việc không được để trống!');
      return;
    }
    if (tasks.some(task => task.name.toLowerCase() === newTask.toLowerCase())) {
      alert('Tên công việc không được trùng!');
      return;
    }
    try {
      const response = await axios.post(API_URL, { name: newTask, completed: false });
      setTasks([...tasks, response.data]);
      setNewTask('');
      document.querySelector('input')?.focus();
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  return (
    <div className="input-section">
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Nhập tên công việc"
      />
      <button onClick={addTask}>Thêm công việc</button>
    </div>
  );
}

export default AddTodo;