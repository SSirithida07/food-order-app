import React from 'react';
import './Login.css';

function Login({ onLogin }) {
  // ฟังก์ชันสำหรับการล็อกอินบทบาท Cashier (ใช้ role เป็น 'staff')
  const handleCashierLogin = () => {
    onLogin('staff');
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Kumoriiz Food App</h2>
        <p className="login-description">เลือกบทบาทของคุณเพื่อเข้าสู่ระบบ</p>
        <div className="role-buttons">
          <button className="role-btn customer-btn" onClick={() => onLogin('customer')}>
           สั่งอาหาร
          </button>
          
          {/* ปุ่มแคชเชียร์ใหม่ - ใช้ role 'staff' */}
          <button className="role-btn cashier-btn" onClick={() => onLogin('cashier')}>
            แคชเชียร์ 
          </button>

          <button className="role-btn kitchen-btn" onClick={() => onLogin('kitchen')}>
            ครัว 
          </button>
          <button className="role-btn admin-btn" onClick={() => onLogin('admin')}>
            แอดมิน 
          </button>
        </div>
      </div>
    </div>
  );
}

export default Login;
