import React, { useState } from 'react';
import MenuList from './components/MenuList/MenuList';
import Cart from './components/Cart/Cart';
import TopBar from './components/TopBar/TopBar';
import Modal from './components/Modal/Modal';
import TableModal from './components/TableModal/TableModal';
import OrderSuccessPopup from './components/OrderSuccessPopup/OrderSuccessPopup';
import Login from './components/Login/Login';
import Kitchen from './components/Kitchen/Kitchen';
import OrderHistory from './components/OrderHistory/OrderHistory';
import AdminDashboard from './components/AdminDashboard/AdminDashboard';
import CashierScreen from './components/CashierScreen/CashierScreen'; 
import menuData from './data/menuData';
import './App.css';

function App() {
  const [userRole, setUserRole] = useState(null);
  const [tableNumber, setTableNumber] = useState(null);
  const [cart, setCart] = useState([]);
  const [isCartVisible, setIsCartVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isOrderComplete, setIsOrderComplete] = useState(false);
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  
  // เพิ่ม state สำหรับออเดอร์ในครัวและประวัติออเดอร์
  const [kitchenOrders, setKitchenOrders] = useState([]);
  const [servedOrders, setServedOrders] = useState([]);
  
  // เพิ่ม state ใหม่สำหรับจัดการการแสดงผล OrderHistory และ AdminDashboard
  const [isViewingHistory, setIsViewingHistory] = useState(false);
  const [isViewingDashboard, setIsViewingDashboard] = useState(false); // New state for dashboard

  const handleLogin = (role) => {
    if (role !== 'customer') {
      setUserRole(role);
      // ส่ง admin ไปยังหน้าแดชบอร์ดทันที
      if (role === 'admin') {
        setIsViewingDashboard(true);
      }
    } else {
      setIsTableModalOpen(true);
    }
  };

  const handleTableSave = (number) => {
    setTableNumber(number);
    setUserRole('customer');
    setIsTableModalOpen(false);
  };

  const handleTableCancel = () => {
    setIsTableModalOpen(false);
  };
  
  const handleLogout = () => {
    setUserRole(null);
    setTableNumber(null);
    setCart([]);
    setIsViewingHistory(false); // รีเซ็ตสถานะการดูประวัติ
    setIsViewingDashboard(false); // Reset dashboard state
  };

  const addToCart = (item) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      setCart(cart.map(cartItem => 
        cartItem.id === item.id 
        ? { ...cartItem, quantity: cartItem.quantity + 1 } 
        : cartItem
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };
  
  const increaseQuantity = (id) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item
    ));
  };

  const decreaseQuantity = (id) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantity: item.quantity - 1 } : item
    ).filter(item => item.quantity > 0));
  };
  
  const toggleCart = () => {
    setIsCartVisible(!isCartVisible);
  };
  
  const openModal = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };
  
  const handleAddToCartFromModal = () => {
    if (selectedItem) {
      addToCart(selectedItem);
      closeModal();
    }
  };
  
  const handleOrder = () => {
    if (cart.length > 0) {
      const newOrder = {
        id: `T${tableNumber}_${Date.now()}`,
        items: cart,
        status: 'preparing',
        time: new Date().toLocaleTimeString('th-TH'),
      };
      setKitchenOrders(prevOrders => [...prevOrders, newOrder]);
      
      setIsOrderComplete(true);
      setCart([]);
      setIsCartVisible(false);
    }
  };
  
  const closeOrderPopup = () => {
    setIsOrderComplete(false);
  };

  const handleUpdateOrderStatus = (orderId) => {
    const updatedOrders = kitchenOrders.map(order => {
      if (order.id === orderId) {
        if (order.status === 'preparing') {
          return { ...order, status: 'ready', time: new Date().toLocaleTimeString('th-TH') };
        } else if (order.status === 'ready') {
          const servedOrder = { ...order, status: 'served', time: new Date().toLocaleTimeString('th-TH') };
          setServedOrders(prevServed => [...prevServed, servedOrder]);
          return null;
        }
      }
      return order;
    }).filter(order => order !== null);

    setKitchenOrders(updatedOrders);
  };

  // ฟังก์ชันสำหรับสลับการแสดงผลระหว่าง Kitchen และ OrderHistory
  const handleShowOrderHistory = () => {
    setIsViewingHistory(true);
    setIsViewingDashboard(false); // Close dashboard view
  };

  const handleBackToKitchen = () => {
    setIsViewingHistory(false);
    setIsViewingDashboard(false); // Close dashboard view
  };
  
  // ฟังก์ชันสำหรับแสดงหน้า AdminDashboard
  const handleShowDashboard = () => {
    setIsViewingDashboard(true);
    setIsViewingHistory(false); // Close history view
  };

  // ฟังก์ชันใหม่สำหรับลบประวัติทั้งหมด
  const handleClearHistory = () => {
    setServedOrders([]);
  };

  if (!userRole) {
    return (
      <>
        <Login onLogin={handleLogin} />
        {isTableModalOpen && <TableModal onSave={handleTableSave} onCancel={handleTableCancel} />}
      </>
    );
  }
  
  if (userRole === 'kitchen') {
    return (
      <>
        <TopBar 
          onLogout={handleLogout} 
          userRole={userRole} 
          onShowOrderHistory={handleShowOrderHistory}
        />
        <div className="kitchen-layout">
          {/* ใช้เงื่อนไขเพื่อสลับการแสดงผล */}
          {isViewingHistory ? (
            <OrderHistory 
              servedOrders={servedOrders} 
              onBack={handleBackToKitchen} 
              onClearHistory={handleClearHistory} 
            />
          ) : (
            <Kitchen 
              orders={kitchenOrders} 
              onUpdateStatus={handleUpdateOrderStatus} 
            />
          )}
        </div>
      </>
    );
  }

  // Admin and Staff roles will see a different layout with dashboard and history links
  if (userRole === 'admin' || userRole === 'staff') {
    return (
      <>
        <TopBar
          onLogout={handleLogout}
          userRole={userRole}
          onShowOrderHistory={handleShowOrderHistory}
          onShowDashboard={handleShowDashboard}
        />
        <div className="admin-layout">
          {isViewingDashboard ? (
            <AdminDashboard servedOrders={servedOrders} />
          ) : isViewingHistory ? (
            <OrderHistory
              servedOrders={servedOrders}
              onBack={handleBackToKitchen}
              onClearHistory={handleClearHistory}
            />
          ) : (
            <Kitchen // Default view for staff
              orders={kitchenOrders}
              onUpdateStatus={handleUpdateOrderStatus}
            />
          )}
        </div>
      </>
    );
  }

  // Customer role
  return (
    <div className="app-container">
      <TopBar 
        toggleCart={toggleCart} 
        cart={cart} 
        onLogout={handleLogout} 
        userRole={userRole} 
        tableNumber={tableNumber}
      />
      
      <div className="main-layout">
        <div className="menu-section"> 
          <MenuList menu={menuData} openModal={openModal} addToCart={addToCart} /> 
        </div>
        
        <div className={`cart-section ${isCartVisible ? 'open' : ''}`}> 
            <Cart 
              cart={cart} 
              increaseQuantity={increaseQuantity} 
              decreaseQuantity={decreaseQuantity}
              handleOrder={handleOrder} 
            />
        </div>
      </div>
      
      {isModalOpen && (
        <Modal 
          item={selectedItem} 
          closeModal={closeModal} 
          addToCart={handleAddToCartFromModal} 
        />
      )}
      
      {isOrderComplete && <OrderSuccessPopup onClose={closeOrderPopup} />}
    </div>
  );
}

export default App;
