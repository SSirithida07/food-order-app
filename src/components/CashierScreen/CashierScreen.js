import React from 'react';
import './CashierScreen.css'; 

function CashierScreen({ cart, updateItemQuantity, goToMenu }) {
  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  // ฟังก์ชันจำลองการยืนยันการสั่งซื้อ (ควรมีการเคลียร์ตะกร้าใน App.js)
  const handleCheckout = () => {
      if (cart.length > 0) {
          alert(`ยืนยันการสั่งซื้อสำเร็จ! ยอดรวม ${total} บาท`);
          // ในแอปจริงต้องเรียกฟังก์ชัน clearCart() จาก App.js ด้วย
          goToMenu(); 
      } else {
          alert("กรุณาเพิ่มสินค้าลงในตะกร้าก่อนทำรายการ");
      }
  };

  return (
    <div className="cashier-screen-container">
      <h2 className="cashier-title">หน้าจอแคชเชียร์ (สรุปคำสั่งซื้อ)</h2>

      {/* ปุ่มกลับไปหน้าเมนู */}
      <button 
        className="back-to-menu-btn" 
        onClick={goToMenu}
      >
        &#9664; กลับไปหน้าเมนู
      </button>

      <div className="cashier-layout">
          <div className="order-summary-box">
              {cart.length === 0 && <p className="cart-empty-message">ไม่มีสินค้าในตะกร้า</p>}
              
              {cart.map(item => (
                <div key={item.id} className="cart-item">
                  <span className="item-name">{item.name}</span>
                  <div className="cart-item-details">
                    
                    {/* ปุ่มควบคุมจำนวน (+ / -) */}
                    <div className="quantity-control">
                        <button 
                          onClick={() => updateItemQuantity(item.id, item.quantity - 1)}
                          className="quantity-btn remove-one-btn"
                          disabled={item.quantity <= 1}
                        >
                          -
                        </button>
                        <span className="item-quantity">{item.quantity}</span>
                        <button
                          onClick={() => updateItemQuantity(item.id, item.quantity + 1)}
                          className="quantity-btn add-one-btn"
                        >
                          +
                        </button>
                    </div>
                    
                    <strong className="item-subtotal">{item.price * item.quantity} บาท</strong>
                    <button
                      onClick={() => updateItemQuantity(item.id, 0)} 
                      className="remove-btn"
                      title="ลบรายการนี้"
                    >
                      X
                    </button>
                  </div>
                </div>
              ))}
          </div>

          <div className="checkout-panel">
              <div className="total-container">
                <h3>รวมทั้งหมด:</h3>
                <h3 className="total-price">{total} บาท</h3>
              </div>
              <button
                  className="checkout-btn"
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
              >
                  ยืนยันการสั่งซื้อ ({total} บาท)
              </button>
          </div>
      </div>
    </div>
  );
}

export default CashierScreen;