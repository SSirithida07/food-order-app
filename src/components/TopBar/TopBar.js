import React from 'react';
import './TopBar.css';
import { FaShoppingCart, FaSignOutAlt, FaUserCircle, FaHistory, FaTachometerAlt } from 'react-icons/fa';

const TopBar = ({ toggleCart, cart = [], onLogout, userRole, tableNumber, onShowOrderHistory, onShowDashboard }) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const accountDisplayName = userRole === 'customer' ? `โต๊ะที่ ${tableNumber}` : userRole;

  return (
    <header className="top-bar-container">
      <h1 className="top-bar-title">Kumoriiz Food App</h1>
      <div className="right-section">
        {userRole === 'customer' && (
          <div className="cart-icon-wrapper" onClick={toggleCart} title="ตะกร้าสินค้า">
            <FaShoppingCart className="cart-icon" />
            {totalItems > 0 && <span className="cart-count">{totalItems}</span>}
          </div>
        )}

        {/* แสดงไอคอนประวัติสำหรับครัว */}
        {userRole === 'kitchen' && (
          <div className="icon-wrapper" onClick={onShowOrderHistory} title="ประวัติออเดอร์">
            <FaHistory className="history-icon" />
          </div>
        )}

        {/* แสดงไอคอนแดชบอร์ดสำหรับ staff */}
        {(userRole === 'staff') && (
          <div className="icon-wrapper" onClick={onShowDashboard} title="แดชบอร์ด">
            <FaTachometerAlt className="dashboard-icon" />
          </div>
        )}
        
        <div className="account-info-wrapper">
          <div className="account-info">
            <FaUserCircle className="account-icon" />
            <span className="account-name">{accountDisplayName}</span>
          </div>

          <button className="logout-button" onClick={onLogout}>
            <FaSignOutAlt className="logout-icon" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
