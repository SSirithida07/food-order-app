import React from 'react';
import './OrderSuccessPopup.css';
import { FaCheckCircle } from 'react-icons/fa'; // หรือใช้ไอคอนอื่น ๆ ตามต้องการ

const OrderSuccessPopup = ({ onClose }) => {
  return (
    <div className="popup-overlay">
      <div className="popup-container">
        <FaCheckCircle className="popup-icon" />
        <h2 className="popup-title">สั่งออเดอร์เสร็จสมบูรณ์!</h2>
        <p className="popup-message">ขอบคุณที่ใช้บริการค่ะ อาหารของคุณกำลังถูกจัดเตรียมแล้ว</p>
        <button className="popup-close-btn" onClick={onClose}>
          ปิด
        </button>
      </div>
    </div>
  );
};

export default OrderSuccessPopup;