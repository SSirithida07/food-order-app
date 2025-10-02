// src/components/MenuItem/MenuItem.js

import React from 'react';
import './MenuItem.css'; 

// รับ prop ทั้ง openModal และ addToCart
function MenuItem({ item, openModal, addToCart }) {
  return (
    <div className="menu-item-card">
      {/* คลิกที่รูปภาพหรือชื่ออาหารเพื่อเปิด Modal ดูรายละเอียด */}
      <div onClick={() => openModal(item)} style={{ cursor: 'pointer' }}>
        <img src={item.image} alt={item.name} className="menu-item-image" />
        <div className="menu-item-content">
          <h3>{item.name}</h3>
          <p><strong>{item.price} บาท</strong></p>
        </div>
      </div>
      
      {/* เพิ่มปุ่ม "เพิ่มลงตะกร้า" โดยตรง */}
      <button 
        className="add-to-cart-btn" 
        onClick={() => addToCart(item)}
      >
        เพิ่มลงตะกร้า
      </button>
    </div>
  );
}

export default MenuItem;