import React, { useState } from 'react';
import './TableModal.css';

function TableModal({ onSave, onCancel }) {
  const [tableNumber, setTableNumber] = useState('');

  const handleSave = () => {
    if (tableNumber.trim() !== '') {
      onSave(tableNumber);
    } else {
      alert('กรุณากรอกหมายเลขโต๊ะ');
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleSave();
    }
  };

  return (
    <div className="table-modal-backdrop">
      <div className="table-modal-content">
        <span className="table-modal-close-btn" onClick={onCancel}>&times;</span>
        <h2>ระบุหมายเลขโต๊ะ</h2>
        <input
          type="text"
          value={tableNumber}
          onChange={(e) => setTableNumber(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="เช่น A1, 25, 30"
          className="table-input"
        />
        <button className="table-save-btn" onClick={handleSave}>
          บันทึก
        </button>
      </div>
    </div>
  );
}

export default TableModal;