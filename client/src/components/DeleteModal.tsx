import React from 'react';
import axios from 'axios';

interface DeleteModalProps {
  taskId: number | null;
  onClose: () => void;
  onDelete: () => void;
}

function DeleteModal({ taskId, onClose, onDelete }: DeleteModalProps) {
  const API_URL = 'http://localhost:8000/tasks';

  const handleDelete = async () => {
    if (taskId) {
      try {
        await axios.delete(`${API_URL}/${taskId}`);
        onDelete();
        onClose();
      } catch (error) {
        console.error('Error deleting task:', error);
      }
    }
  };

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Xác nhận xóa</h2>
        <p>Bạn có chắc chắn muốn xóa công việc này?</p>
        <button onClick={onClose}>Hủy</button>
        <button onClick={handleDelete}>Xóa</button>
      </div>
    </div>
  );
}

export default DeleteModal;