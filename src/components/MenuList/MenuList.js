// src/components/MenuList/MenuList.js

import React from 'react';
import MenuItem from '../MenuItem/MenuItem';
import './MenuList.css'; 

// รับ prop ทั้ง openModal และ addToCart
function MenuList({ menu, openModal, addToCart }) {
  return (
    <div>
      <h2 className="menu-title">เมนูอาหาร</h2>
      <div className="menu-grid">
        {menu.map(item => (
          // ส่ง prop ทั้ง openModal และ addToCart ไปให้ MenuItem
          <MenuItem 
            key={item.id} 
            item={item} 
            openModal={openModal} 
            addToCart={addToCart} 
          />
        ))}
      </div>
    </div>
  );
}

export default MenuList;