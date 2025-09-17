import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';
import AddTodo from './components/AddTodo';
import TodoList from './components/TodoList';
import DeleteModal from './components/DeleteModal';
import EditModal from './components/EditModal';

interface Task {
  id: number;
  name: string;
  completed: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [taskToDelete, setTaskToDelete] = useState<number | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState<Task | null>(null);

  const API_URL = 'http://localhost:8000/tasks';

  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    setLoading(true);
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">
      <h1>Quản lý công việc</h1>
      <AddTodo tasks={tasks} setTasks={setTasks} />
      {loading && <div className="loading">Đang tải...</div>}
      <TodoList
        tasks={tasks}
        setTasks={setTasks}
        setShowDeleteModal={setShowDeleteModal}
        setTaskToDelete={setTaskToDelete}
        setShowEditModal={setShowEditModal}
        setTaskToEdit={setTaskToEdit}
      />
      <div className="action-buttons">
        <button>Xóa công việc hoàn thành</button>
        <button>Xóa tất cả công việc</button>
      </div>
      {showDeleteModal && (
        <DeleteModal
          taskId={taskToDelete}
          onClose={() => setShowDeleteModal(false)}
          onDelete={fetchTasks}
        />
      )}
      {showEditModal && taskToEdit && (
        <EditModal
          task={taskToEdit}
          onClose={() => setShowEditModal(false)}
          onUpdate={fetchTasks}
        />
      )}
    </div>
  );
}

export default App;