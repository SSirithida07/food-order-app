import React from 'react';
import './Modal.css';

const Modal = ({ item, closeModal, addToCart }) => {
  if (!item) return null; // ตรวจสอบว่ามีข้อมูล item หรือไม่

  return (
    <div className="modal-backdrop" onClick={closeModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}> {/* หยุด event bubbling เพื่อไม่ให้ Modal ปิดเมื่อคลิกด้านใน */}
        <button className="modal-close-btn" onClick={closeModal}>&times;</button>
        <img src={item.image} alt={item.name} className="modal-image" />
        <div className="modal-details">
          <h2>{item.name}</h2>
          <p className="modal-price"><strong>{item.price} บาท</strong></p>
          <p className="modal-description">
            นี่คือรายละเอียดของ {item.name}. รสชาติเข้มข้นถึงใจ หอมเครื่องปรุง อร่อยจนต้องบอกต่อ!
          </p>
          <button className="modal-add-btn" onClick={addToCart}>
            เพิ่มลงตะกร้า
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;