import React, { useState } from 'react';
import axios from 'axios';

interface Task {
  id: number;
  name: string;
  completed: boolean;
}

interface EditModalProps {
  task: Task;
  onClose: () => void;
  onUpdate: () => void;
}

function EditModal({ task, onClose, onUpdate }: EditModalProps) {
  const [editedTaskName, setEditedTaskName] = useState(task.name);
  const API_URL = 'http://localhost:8000/tasks';

  const updateTask = async () => {
    if (!editedTaskName.trim()) {
      alert('Tên công việc không được để trống!');
      return;
    }
    try {
      const response = await axios.patch(`${API_URL}/${task.id}`, { name: editedTaskName });
      onUpdate();
      onClose();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Cập nhật công việc</h2>
        <input
          type="text"
          value={editedTaskName}
          onChange={(e) => setEditedTaskName(e.target.value)}
          placeholder="Nhập tên công việc"
        />
        <button onClick={onClose}>Hủy</button>
        <button onClick={updateTask}>Cập nhật</button>
      </div>
    </div>
  );
}

export default EditModal;