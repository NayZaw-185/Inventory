import React, { useState, useEffect } from "react";
import axios from "axios";

const CustomerProducts = () => {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [openModel,setOpenModel]=useState(false)
  const [orderData,setOrderData]=useState(
    {
        productId:"",
        quantity:1,
        total:0,
        stock:0,
        price:0
    }
  )

  const token = localStorage.getItem("pos-token");

  const fetchProductsData = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/products", {
        headers: { token },
      });

      if (response.data.success) {
        setCategories(response.data.categories || []);
        setProducts(response.data.product || []);
      } else {
        console.error("Failed to fetch products data, please try again later.");
      }
    } catch (error) {
      console.error("Error fetching products data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductsData();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchSearch =
      product.name.toLowerCase().includes(searchValue.toLowerCase()) ||
      product.description.toLowerCase().includes(searchValue.toLowerCase());

    const matchCategory =
      selectedCategory === "" ||
      product.categoryId?.categoryName === selectedCategory;

    return matchSearch && matchCategory;
  });

  const openEditModal = (product) => {
    console.log("Order/Edit product", product);
  };

  const handleOrderChange =(product) =>{
    setOrderData({
        productId:product._id,
        quantity:1,
        total:product.price,
        stock:product.stock,
        price:product.price
    })
    setOpenModel(true)
  }
  const closeModal =()=>
  {
        setOpenModel(false)
  }
  const handleSubmit=async(e)=>
  {
        e.preventDefault()
        try {
            const response = await axios.post("http://localhost:3000/api/orders/add",orderData,{
        headers: { token },
      });
      if(response.data.success)
      {
        setOpenModel(false)
        setOrderData({
            productId:'',quantity:1,stock:0,total:0,price:0
        })
        alert("Order Addded SucessFully")

      }
    }
    catch(error){
        console.log(error)
            alert("Error",error.message)
    }
            
       
        
  }
  const increaseQuantity=(e)=>
  {
     const value = parseInt(e.target.value, 10) || 0;
    if(value > orderData.stock)
    {
        alert("Not Enough Items")
    }
    else
    {
    setOrderData((prev)=>(
        {
            ...prev,
            quantity:parseInt(value),
            total:parseInt(value) * parseInt(orderData.price)
        }
    ))
    }
  }

  if (loading) return <p className="text-white">Loading...</p>;

  return (
    <div>
      <div className="py-4 px-6">
        <h2 className="text-3xl font-bold text-center text-white drop-shadow-md">
          Products
        </h2>
        <div className="py-4 px-6 justify-between items-center flex gap-4">
          {/* Category Filter */}
          <select
            name="category"
            className="border border-white/30 rounded-lg p-2 w-auto text-white bg-white/10 placeholder-gray-300 backdrop-blur-md"
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((cat, index) => (
              <option key={index} value={cat.categoryName}>
                {cat.categoryName}
              </option>
            ))}
          </select>

          {/* Search Filter */}
          <input
            type="text"
            className="border border-white/30 rounded-lg p-2 w-auto text-white bg-white/10 placeholder-gray-300 backdrop-blur-md"
            placeholder="Search Products..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
          />
        </div>
      </div>

      {/* Products Table */}
      <div className="overflow-x-auto">
        <table className="w-[1400px] border-collapse rounded-xl overflow-hidden mt-4 backdrop-blur-xl bg-white/10">
          <thead>
            <tr className="bg-white/20 text-white">
              <th className="p-3 border-b border-white/20">#</th>
              <th className="p-3 border-b border-white/20">Product Name</th>
              <th className="p-3 border-b border-white/20">
                Product Description
              </th>
              <th className="p-3 border-b border-white/20">Category Name</th>
              <th className="p-3 border-b border-white/20">Price</th>
              <th className="p-3 border-b border-white/20">Stock</th>
              <th className="p-3 border-b border-white/20">Actions</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {filteredProducts.map((product, index) => (
              <tr
                key={product._id}
                className="hover:bg-white/20 transition rounded-lg"
              >
                <td className="p-3 border-b border-white/20 text-white">
                  {index + 1}
                </td>
                <td className="p-3 border-b border-white/20 text-white">
                  {product?.name}
                </td>
                <td className="p-3 border-b border-white/20 text-white">
                  {product.description}
                </td>
                <td className="p-3 border-b border-white/20 text-white">
                  {product.categoryId?.categoryName}
                </td>
                <td className="p-3 border-b border-white/20 text-white">
                  {product.price}
                </td>
                <td className="p-3 border-b border-white/20 text-white">
                  <span className="rounded-full font-bold">
                    {product.stock === "0" ? (
                      <span className="text-red-500">{product.stock}</span>
                    ) : product.stock < 5 && product.stock > 1 ? (
                      <span className="text-yellow-500">{product.stock}</span>
                    ) : (
                      <span className="text-green-500">{product.stock}</span>
                    )}
                  </span>
                </td>
                <td className="p-3 border-b border-white/20 text-center space-x-2">
                  {product.stock === "0" ? (
                    <button
                      className="px-3 py-1 bg-red-400/90 hover:bg-red-400/90 text-black font-medium rounded-lg shadow-md backdrop-blur-sm transition cursor-pointer"
                    >
                      Out Of Stock
                    </button>
                  ) : (
                    <button
                        onClick={()=>handleOrderChange(product)}
                      className="px-3 py-1 bg-green-400/50 hover:bg-green-400/90 text-black font-medium rounded-lg shadow-md backdrop-blur-sm transition cursor-pointer"

                    >
                      Order
                    </button>
                  )}
                </td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td
                  colSpan="7"
                  className="p-4 text-center text-gray-300 italic"
                >
                  No products found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {openModel && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center">
          <div className="rounded-xl border border-white/40 bg-white/20 text-black placeholder-white text-base backdrop-blur-lg shadow-xl p-6 w-96">
            <h2 className="text-xl font-bold mb-4 text-center text-white">
              Place Order
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block mb-2 text-white">Product Name</label>
                <input
                  type="number"
                  name="quantity"
                  value={orderData.quantity}
                onChange={increaseQuantity}
                    min="1"
                  className="border border-gray-300 rounded-md p-2 w-full bg-white/10 text-white"
                  placeholder="Increase Quantity"
                  required
                />
                <div className="border border-white/30 rounded-lg p-2 w-auto text-white bg-white/10 placeholder-gray-300 backdrop-blur-md mt-2"><p>Total : {orderData.quantity*orderData.price}</p></div>
                
              </div>

              

              <div className="flex justify-between mt-3">
                <button
                  type="submit"
                  className="bg-blue-500/70 text-white rounded-md px-4 py-2 shadow-md"
                >
                Take Orders
                </button>
                <button
                  type="button"
                  className="bg-red-500/70 text-white rounded-md px-4 py-2 shadow-md"
                  onClick={closeModal}

                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerProducts;
