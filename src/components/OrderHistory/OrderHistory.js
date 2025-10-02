import React from 'react';
import { FaArrowLeft, FaTrashAlt } from 'react-icons/fa';
import './OrderHistory.css';

// รับ prop onBack และ onClearHistory ที่ส่งมาจาก App.js
const OrderHistory = ({ servedOrders, onBack, onClearHistory }) => {
  return (
    <div className="order-history-container">
      <div className="order-history-header">
        <button onClick={onBack} className="back-button">
          <FaArrowLeft /> 
        </button>
        <h2>ประวัติคำสั่งซื้อ</h2>
        {/* เพิ่มปุ่ม "ลบทั้งหมด" */}
        {servedOrders.length > 0 && (
          <button onClick={onClearHistory} className="clear-button">
            <FaTrashAlt />
          </button>
        )}
      </div>

      <div className="order-list">
        {servedOrders.length === 0 ? (
          <p className="no-history-text">ไม่มีประวัติคำสั่งซื้อ</p>
        ) : (
          servedOrders.map((order) => (
            <div key={order.id} className="order-card">
              <h3>{`ออเดอร์โต๊ะที่ ${order.id.split('_')[0].substring(1)}`}</h3>
              <p>เวลา: {order.time}</p>
              <ul className="order-items">
                {order.items.map((item, index) => (
                  <li key={index} className="order-item">
                    {item.name} x {item.quantity}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default OrderHistory;
