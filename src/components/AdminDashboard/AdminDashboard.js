import React, { useMemo } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  PieChart, Pie, Cell, ResponsiveContainer
} from 'recharts';
import { motion } from 'framer-motion';
import { ShoppingCart, DollarSign } from 'lucide-react';
import './AdminDashboard.css';

const AdminDashboard = ({ servedOrders }) => {
  const { barChartData, pieChartData, mostOrderedItems, leastOrderedItems, totalOrders, totalRevenue } = useMemo(() => {
    const itemQuantityMap = new Map();
    let totalOrders = 0;
    let totalRevenue = 0;

    servedOrders.forEach(order => {
      order.items.forEach(item => {
        const currentQuantity = itemQuantityMap.get(item.name) || 0;
        itemQuantityMap.set(item.name, currentQuantity + item.quantity);
        totalOrders += item.quantity;
        totalRevenue += item.price * item.quantity;
      });
    });

    const sortedItems = Array.from(itemQuantityMap, ([name, quantity]) => ({ name, quantity }))
      .sort((a, b) => b.quantity - a.quantity);

    const mostOrderedItems = sortedItems.slice(0, 5);
    const leastOrderedItems = sortedItems.slice(-5).reverse();
    const barChartData = sortedItems;

    const itemRevenueMap = new Map();
    servedOrders.forEach(order => {
      order.items.forEach(item => {
        const currentRevenue = itemRevenueMap.get(item.name) || 0;
        itemRevenueMap.set(item.name, currentRevenue + (item.price * item.quantity));
      });
    });

    const pieChartData = Array.from(itemRevenueMap, ([name, value]) => ({ name, value }));
    return { barChartData, pieChartData, mostOrderedItems, leastOrderedItems, totalOrders, totalRevenue };
  }, [servedOrders]);

  const COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

  if (servedOrders.length === 0) {
    return (
      <div className="no-data-container">
        <div className="no-data-card">
          <h2 className="no-data-heading">ยังไม่มีข้อมูลออเดอร์ที่ถูกเสิร์ฟ</h2>
          <p className="no-data-text">เมื่อมีออเดอร์ที่ถูกเสิร์ฟแล้ว ข้อมูลจะแสดงที่นี่</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-container">
      <h1 className="admin-dashboard-title">สรุปภาพรวมแอดมิน</h1>

      {/* Summary Cards */}
      <div className="summary-grid">
        <motion.div whileHover={{ scale: 1.05 }} className="summary-card-base summary-card-orders">
          <div>
            <h3 className="summary-card-title">จำนวนออเดอร์ทั้งหมด</h3>
            <p className="summary-card-value">{totalOrders}</p>
          </div>
          <ShoppingCart size={40} />
        </motion.div>
        <motion.div whileHover={{ scale: 1.05 }} className="summary-card-base summary-card-revenue">
          <div>
            <h3 className="summary-card-title">รายได้รวม</h3>
            <p className="summary-card-value">{totalRevenue.toLocaleString()} ฿</p>
          </div>
          <DollarSign size={40} />
        </motion.div>
      </div>

      <div className="chart-container">
        {/* Bar Chart */}
        <motion.div whileHover={{ scale: 1.02 }} className="chart-card">
          <h2 className="chart-title">จำนวนออเดอร์ที่ถูกเสิร์ฟ (ตามเมนู)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barChartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" angle={-15} textAnchor="end" height={50} style={{ fontSize: '0.8rem' }} />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="quantity" fill="#3B82F6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pie Chart */}
        <motion.div whileHover={{ scale: 1.02 }} className="chart-card">
          <h2 className="chart-title">รายได้รวม (ตามเมนู)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieChartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {pieChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Tables */}
      <div className="table-grid">
        {/* Most Ordered */}
        <motion.div whileHover={{ scale: 1.01 }} className="table-card">
          <h2 className="table-title">เมนูยอดนิยม</h2>
          <div className="table-wrapper">
            <table className="dashboard-table">
              <thead className="table-header">
                <tr>
                  <th className="table-header-cell">เมนู</th>
                  <th className="table-header-cell">จำนวน</th>
                </tr>
              </thead>
              <tbody className="table-body">
                {mostOrderedItems.map((item, index) => (
                  <tr key={index} className="table-row">
                    <td className="table-cell-name">{item.name}</td>
                    <td className="table-cell-quantity">{item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Least Ordered */}
        <motion.div whileHover={{ scale: 1.01 }} className="table-card">
          <h2 className="table-title">เมนูน้อยนิยม</h2>
          <div className="table-wrapper">
            <table className="dashboard-table">
              <thead className="table-header">
                <tr>
                  <th className="table-header-cell">เมนู</th>
                  <th className="table-header-cell">จำนวน</th>
                </tr>
              </thead>
              <tbody className="table-body">
                {leastOrderedItems.map((item, index) => (
                  <tr key={index} className="table-row">
                    <td className="table-cell-name">{item.name}</td>
                    <td className="table-cell-quantity">{item.quantity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
