import React from 'react';
import './Kitchen.css';

function Kitchen({ orders, onUpdateStatus }) {
  const getStatusText = (status) => {
    switch (status) {
      case 'preparing': return 'กำลังทำ';
      case 'ready': return 'พร้อมเสิร์ฟ';
      default: return '';
    }
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'preparing': return 'status-preparing';
      case 'ready': return 'status-ready';
      default: return '';
    }
  };

  const preparingOrders = orders.filter(order => order.status === 'preparing');
  const readyOrders = orders.filter(order => order.status === 'ready');

  if (orders.length === 0) {
    return (
      <div className="kitchen-no-orders-container">
        <div className="kitchen-no-orders-card">
          <h2 className="kitchen-no-orders-heading">ยังไม่มีรายการออเดอร์</h2>
          <p className="kitchen-no-orders-text">เมื่อมีออเดอร์เข้ามา จะแสดงรายการที่นี่</p>
        </div>
      </div>
    );
  }

  return (
    <div className="kitchen-container">
      <div className="kitchen-header">
        <h2>รายการออเดอร์ทั้งหมด</h2>
      </div>

      <div className="kitchen-sections">
        {/* ส่วนแสดงออเดอร์ที่กำลังทำ */}
        <div className="section">
          <h3 className="section-title preparing-title">กำลังทำ ({preparingOrders.length})</h3>
          {preparingOrders.length > 0 ? (
            <div className="order-grid">
              {preparingOrders.map((order) => (
                <div key={order.id} className="order-card">
                  <div className="order-card-header">
                    <h3>ออเดอร์ #{order.tableNumber}</h3>
                    <span className={`order-status ${getStatusClass(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                  <ul className="order-item-list">
                    {order.items.map((item, index) => (
                      <li key={index}>
                        <span>- {item.name}</span>
                        <span>x{item.quantity}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="order-time">{order.time}</div>
                  <button
                    className="action-button"
                    onClick={() => onUpdateStatus(order.id)}
                  >
                    พร้อมเสิร์ฟ
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-orders-in-section">ยังไม่มีออเดอร์ที่กำลังทำ</div>
          )}
        </div>

        {/* ส่วนแสดงออเดอร์ที่พร้อมเสิร์ฟ */}
        <div className="section">
          <h3 className="section-title ready-title">พร้อมเสิร์ฟ ({readyOrders.length})</h3>
          {readyOrders.length > 0 ? (
            <div className="order-grid">
              {readyOrders.map((order) => (
                <div key={order.id} className="order-card ready-card">
                  <div className="order-card-header">
                    <h3>ออเดอร์ #{order.tableNumber}</h3>
                    <span className={`order-status ${getStatusClass(order.status)}`}>
                      {getStatusText(order.status)}
                    </span>
                  </div>
                  <ul className="order-item-list">
                    {order.items.map((item, index) => (
                      <li key={index}>
                        <span>- {item.name}</span>
                        <span>x{item.quantity}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="order-time">{order.time}</div>
                  <button
                    className="action-button served-button"
                    onClick={() => onUpdateStatus(order.id)}
                  >
                    เสิร์ฟแล้ว
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="no-orders-in-section">ยังไม่มีออเดอร์ที่พร้อมเสิร์ฟ</div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Kitchen;
