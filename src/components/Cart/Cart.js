// src/components/Cart/Cart.js

import React from 'react';
import './Cart.css';

// รับฟังก์ชันใหม่เป็น prop
function Cart({ cart, increaseQuantity, decreaseQuantity, handleOrder }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  return (
    <div className="cart-container">
      <h2 className="cart-title">ตะกร้าของคุณ</h2>
      
      <div className="cart-item-list">
        {cart.length === 0 && <p className="cart-empty-message">ไม่มีสินค้าในตะกร้า</p>}
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <span>{item.name}</span>
            <div className="cart-item-details">
              {/* ปุ่ม + และ - */}
              <div className="quantity-controls">
                <button onClick={() => decreaseQuantity(item.id)} className="quantity-btn minus">-</button>
                <span className="quantity">{item.quantity}</span>
                <button onClick={() => increaseQuantity(item.id)} className="quantity-btn plus">+</button>
              </div>
              <strong className="item-price-total">{item.price * item.quantity} บาท</strong>
            </div>
          </div>
        ))}
      </div>
      
      <div className="total-container">
        <h3>รวมทั้งหมด:</h3>
        <h3 className="total-price">{total} บาท</h3>
      </div>
      
      {cart.length > 0 && (
        <button 
          className="order-btn"
          onClick={handleOrder}
        >
          ส่งออเดอร์
        </button>
      )}
    </div>
  );
}

export default Cart;