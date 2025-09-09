import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Orders = () => {
  const [orders,setOrders]=useState([])
  // const [filteredProducts,setFilteredProducts]=useState([])
  const token = localStorage.getItem("pos-token");

   const fetchOrders= async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/orders", {
        headers: { token:token },
      });

      if (response.data.success) {
          setOrders(response.data.orders)
      } else {
        console.error("Failed to fetch products data, please try again later.");
      }
    } catch (error) {
      console.log(error)
      console.error("Error fetching products data:", error);
    } 
  };
  useEffect(()=>{
    fetchOrders();
  })
  return (
     <div className="w-full h-full flex flex-col gap-4 p-6 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl shadow-lg backdrop-blur-x">
      <h1 className="text-3xl font-bold text-center text-white drop-shadow-md">
        Order
      </h1>
      <div>
        <table className="w-full border-collapse rounded-xl overflow-hidden mt-4 backdrop-blur-xl bg-white/10">
          <thead>
            <tr className="bg-white/20 text-white">
              <th className="p-3 border-b border-white/20">#</th>
              <th className="p-3 border-b border-white/20">Product Name</th>
              <th className="p-3 border-b border-white/20">Category Name</th>
              <th className="p-3 border-b border-white/20">Quantity</th>
              <th className="p-3 border-b border-white/20">Total Price</th>
              <th className="p-3 border-b border-white/20">Date</th>
            </tr>
          </thead>
          <tbody className="text-center">
           {orders && orders.map((order,index) => (
              <tr
                key={order._id}
                className="hover:bg-white/20 transition rounded-lg"
              >
                <td className="p-3 border-b border-white/20 text-white">
                  {index + 1}
                </td>
                <td className="p-3 border-b border-white/20 text-white">
                  {order?.product.name}
                </td>
                <td className="p-3 border-b border-white/20 text-white">
                  {order.product.categoryId.categoryName}
                </td>
                <td className="p-3 border-b border-white/20 text-white">
                  {order.quantity}
                </td>
                <td className="p-3 border-b border-white/20 text-white">
                  {order.totalPrice}
                </td>
                <td className="p-3 border-b border-white/20 text-center space-x-2 text-white">
                 {new Date(order.orderDate).toLocaleDateString()}
                </td>
              </tr>
            ))}
            {/* {orders.length === 0 && (
              <tr>
                <td
                  colSpan="7"
                  className="p-4 text-center text-gray-300 italic"
                >
                  No Records
                </td>
              </tr>
            )} */}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Orders