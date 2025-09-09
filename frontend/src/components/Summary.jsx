import React, { useEffect, useState } from "react";
import axios from "axios";

const Summary = () => {
  const token = localStorage.getItem("pos-token");
  const [dashboardData, setDashBoardData] = useState({
    totalProducts: 0,
    totalStock: 0,
    ordersToday: 0,
    revenue: 0,
    outOfStock: [],
    highestSaleProduct: null,
    lowstock: [],
  });
  const [loading, setLoading] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:3000/api/dashboard", {
        headers: { token },
      });
      console.log("API Response:", response.data);

      // Check if backend sends { dashboardData: { ... } } or just { ... }
      if (response.data.dashboardData) {
        setDashBoardData(response.data.dashboardData);
      } else {
        setDashBoardData(response.data);
      }
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return <div>Loading......</div>;
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold text-white drop-shadow-md">
        Dashboard
      </h2>

      {/* Top Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-27 my-6">
        <div
          className="w-[250px] h-[120px] rounded-2xl border border-white/20 
          bg-red-500/20 hover:bg-red-500/30 
          text-white shadow-md hover:shadow-lg hover:shadow-red-500/40 
          backdrop-blur-xl transition transform hover:scale-105 
          cursor-pointer flex flex-col items-center justify-center"
        >
          <p className="text-lg font-semibold">Total Product</p>
          <p className="text-2xl font-bold">
            {dashboardData?.totalProducts ?? 0}
          </p>
        </div>

        <div
          className="w-[250px] h-[120px] rounded-2xl border border-white/20 
          bg-green-500/20 hover:bg-green-500/30 
          text-white shadow-md hover:shadow-lg hover:shadow-green-500/40 
          backdrop-blur-xl transition transform hover:scale-105 
          cursor-pointer flex flex-col items-center justify-center"
        >
          <p className="text-lg font-semibold">Total Stock</p>
          <p className="text-2xl font-bold">{dashboardData?.totalStock ?? 0}</p>
        </div>

        <div
          className="w-[250px] h-[120px] rounded-2xl border border-white/20 
          bg-yellow-500/20 hover:bg-yellow-500/30 
          text-white shadow-md hover:shadow-lg hover:shadow-yellow-500/40 
          backdrop-blur-xl transition transform hover:scale-105 
          cursor-pointer flex flex-col items-center justify-center"
        >
          <p className="text-lg font-semibold">Orders Today</p>
          <p className="text-2xl font-bold">
            {dashboardData?.ordersToday ?? 0}
          </p>
        </div>

        <div
          className="w-[250px] h-[120px] rounded-2xl border border-white/20 
          bg-purple-500/20 hover:bg-purple-500/30 
          text-white shadow-md hover:shadow-lg hover:shadow-purple-500/40 
          backdrop-blur-xl transition transform hover:scale-105 
          cursor-pointer flex flex-col items-center justify-center"
        >
          <p className="text-lg font-semibold">Revenue</p>
          <p className="text-2xl font-bold">${dashboardData?.revenue ?? 0}</p>
        </div>
      </div>

      {/* Bottom Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 ">
        {/* Out of Stock */}
        <div
          className="rounded-2xl border border-white/20 bg-white/10 
          backdrop-blur-xl shadow-xl p-4 hover:bg-white/30 shadow-red-700 "
        >
          <h3 className="text-xl font-semibold text-white mb-3 mt-3">
            Out Of Stock Products
          </h3>

          {dashboardData.outOfStock?.length > 0 ? (
            <ul className="space-y-2">
              {dashboardData.outOfStock.map((product, index) => (
                <li key={index} className="text-gray-300">
                  {product.name}{" "}
                  <span className="text-gray-400">
                    ({product.categoryName || "Uncategorized"})
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500 ">No Product out of stock</p>
          )}
        </div>

        {/* Highest Sales */}
        <div
          className="rounded-2xl border border-white/20 bg-white/10 
      backdrop-blur-xl shadow-xl p-4 hover:bg-white/30 shadow-green-700"
        >
          <h3 className="text-xl font-semibold text-white mb-3 mt-3">
            Highest Sales Product
          </h3>
          {dashboardData.highestSaleProduct ? (
            <div className="text-gray-300">
              <p>
                <strong>Name : </strong>
                {dashboardData.highestSaleProduct?.name}
              </p>
              <p>
                <strong>Category : </strong>
                {dashboardData.highestSaleProduct?.category || "Uncategorized"}
              </p>
              <p>
                <strong>Total Units Sold : </strong>
                {dashboardData.highestSaleProduct?.totalQuantity}
              </p>
            </div>
          ) : (
            <p className="text-gray-500">No highest sales data</p>
          )}
        </div>

        {/* Low Stock */}
        <div
          className="rounded-2xl border border-white/20 bg-white/10 
          backdrop-blur-xl shadow-xl p-4 hover:bg-white/30 shadow-amber-700"
        >
          <h3 className="text-xl font-semibold text-white mb-3 mt-3">
            Low Stock Products
          </h3>
          {dashboardData.lowstock?.length > 0 ? (
            <ul className="space-y-2">
              {dashboardData.lowstock.map((product, index) => (
                <li key={index} className="text-gray-300">
                  <strong>{product.name}</strong> - {product.stock} left{" "}
                  <span className="text-gray-400">
                    ({product.categoryId?.categoryName || "Uncategorized"})
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-gray-500">No Low Stock Product</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Summary;
