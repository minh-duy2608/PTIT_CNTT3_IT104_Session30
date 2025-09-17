import React from 'react';
import axios from 'axios';

interface Task {
  id: number;
  name: string;
  completed: boolean;
}

interface TodoListProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
  setShowDeleteModal: React.Dispatch<React.SetStateAction<boolean>>;
  setTaskToDelete: React.Dispatch<React.SetStateAction<number | null>>;
  setShowEditModal: React.Dispatch<React.SetStateAction<boolean>>;
  setTaskToEdit: React.Dispatch<React.SetStateAction<Task | null>>;
}

function TodoList({
  tasks,
  setTasks,
  setShowDeleteModal,
  setTaskToDelete,
  setShowEditModal,
  setTaskToEdit,
}: TodoListProps) {
  const API_URL = 'http://localhost:8000/tasks';

  const toggleComplete = async (id: number) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
      try {
        const response = await axios.patch(`${API_URL}/${id}`, { completed: !task.completed });
        const updatedTasks = tasks.map(t => t.id === id ? response.data : t);
        setTasks(updatedTasks);
        if (updatedTasks.every(t => t.completed)) {
          alert('Hoàn thành công việc');
        }
      } catch (error) {
        console.error('Error updating task:', error);
      }
    }
  };

  return (
    <ul className="task-list" style={{ maxHeight: '250px', overflowY: 'auto' }}>
      {tasks.slice(0, 5).map(task => (
        <li key={task.id} className={task.completed ? 'completed' : ''}>
          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => toggleComplete(task.id)}
          />
          {task.name}
          <div className="task-actions">
            <button onClick={() => {
              setTaskToEdit(task);
              setShowEditModal(true);
            }}>Sửa</button>
            <span onClick={() => {
              setTaskToDelete(task.id);
              setShowDeleteModal(true);
            }}>🗑️</span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;