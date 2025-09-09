import React, { useEffect, useState } from "react";
import axios from "axios";

const Products = () => {
  const [openModel, setOpenModel] = useState(false);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const token = localStorage.getItem("pos-token");
  const [editingProduct,setEditingProduct]=useState(null)
  const [filterproducts,setFilterProducts]=useState([])
  const [addEditModel, setAddEditModel] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
    categoryId: "",
    supplierId: "",
  });

  // Fetch products + categories + suppliers
  const fetchProductsData = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/products", {
        headers: { token:token },
      });

      if (response.data.success) {
        setSuppliers(response.data.suppliers || []);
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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
    const openEditModal = (product) => {
      console.log(product)
    setFormData({
      name:product.name,
      description:product.description,
      stock:product.stock,
      price:product.price,
      categoryId:product.categoryId,
      supplierId:product.supplierId
    });
    setEditingProduct(product);
    setOpenModel(true);
  };
  const openAddModal = () => {
    setFormData({ name: "", description: "", stock: "", price: "", categoryId:"",supplierId:""});
    setEditingProduct(null);
    setOpenModel(true);
  };
   const closeAddModal = () => {
    setFormData({ name: "", description: "", stock: "", price: "", categoryId:"",supplierId:""});
    setEditingProduct(null);
    setOpenModel(false);
  };
   const  handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this Product?")) return;
    try {
      await axios.delete(`http://localhost:3000/api/products/${id}`, {
        headers: { token:token },
      });
      setProducts((prev) => prev.filter((s) => s._id !== id));
      setFilterProducts((prev) => prev.filter((s) => s._id !== id));
    } catch (error) {
      console.error("Error deleting Product:", error.message);
    }
  };
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    if (value === "") {
      setFilterProducts([]);
    } else {
      setFilterProducts(
        products.filter(
          (product) =>
            product.name.toLowerCase().includes(value) ||
            product.description.toLowerCase().includes(value)
           
        )
      );
    }
  };

  const handleSubmit = async (e) => {
 e.preventDefault();
    try {
      if (editingProduct) {
        // Editing
        const response = await axios.put(
          `http://localhost:3000/api/products/${editingProduct._id}`,
          formData,
         {headers: { token:token }},
        );
        if (response.data?.success) {
          alert("Product updated successfully");
          fetchProductsData();
          closeAddModal();
        } else {
          alert("Failed to update Product. Try again.");
        }
      } else {
        // Adding
        const response = await axios.post(
          "http://localhost:3000/api/products/add",
          formData,
           {headers: { token:token }},
        );
        if (response.data?.success) {
          alert("Product added successfully");
          fetchProductsData();
          closeAddModal();
        } else {
          alert("Failed to add Product. Try again.");
        }
      }
    } catch (error) {
      console.error("Error submitting Product:", error.message);
      alert("Could not connect to server.");
    }
  };

  if (loading) {
    return <div className="text-white text-center mt-10">Loading...</div>;
  }

  return (
    <div className="w-full h-full flex flex-col gap-4 p-6 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl shadow-lg backdrop-blur-x">
      <h1 className="text-3xl font-bold text-center text-white drop-shadow-md">
        Products Management
      </h1>

      <div className="flex justify-between items-center">
        <input
          type="text"
          className="border border-white/30 rounded-lg p-2 w-72 text-white bg-white/10 placeholder-gray-300 backdrop-blur-md"
          placeholder="Search Products..."
          onChange={handleSearch}
        />
        <button
          className="bg-blue-500/70 hover:bg-blue-500/90 text-white rounded-lg px-4 py-2 shadow-md backdrop-blur-md"
          onClick={openAddModal}
        >
          Add Product
        </button>
      </div>

      {/* ✅ Fixed Table Structure */}
      <div>
        <table className="w-full border-collapse rounded-xl overflow-hidden mt-4 backdrop-blur-xl bg-white/10">
          <thead>
            <tr className="bg-white/20 text-white">
              <th className="p-3 border-b border-white/20">#</th>
              <th className="p-3 border-b border-white/20">Product Name</th>
              <th className="p-3 border-b border-white/20">Product Description</th>
              <th className="p-3 border-b border-white/20">Category Name</th>
              <th className="p-3 border-b border-white/20">Supplier Name</th>
              <th className="p-3 border-b border-white/20">Price</th>
              <th className="p-3 border-b border-white/20">Stock</th>
              <th className="p-3 border-b border-white/20">Actions</th>
            </tr>
          </thead>
          <tbody className="text-center">
           {(filterproducts.length > 0 ? filterproducts : products).map(
              (product, index) => (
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
                  {product.supplierId?.name}
                </td>
                <td className="p-3 border-b border-white/20 text-white">
                  {product.price}
                </td>
                <td className="p-3 border-b border-white/20 text-white">
                  <span className="rounded-full font-bold">
                  {product.stock === '0' ? (
                    <span className="text-red-500">{product.stock}</span>
                  ) : product.stock < 5 && product.stock>1 ? (
                    <span className="text-yellow-500">{product.stock}</span>
                  ) : (
                    <span className="text-green-500">{product.stock}</span>
                  )}
                  </span>
                </td>
                <td className="p-3 border-b border-white/20 text-center space-x-2">
                  <button
                    className="px-3 py-1 bg-yellow-400/50 hover:bg-yellow-400/90 text-black font-medium rounded-lg shadow-md backdrop-blur-sm transition cursor-pointer"
                    onClick={()=>openEditModal(product)}
                  >
                    Edit
                  </button>
                  <button
                    className="px-3 py-1 bg-red-500/50 hover:bg-red-500/90 text-white font-medium rounded-lg shadow-md backdrop-blur-sm transition cursor-pointer"
                    onClick={()=>handleDelete(product._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Product Modal */}
      {openModel && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center">
          <div className="rounded-xl border border-white/40 bg-white/20 text-black placeholder-white text-base backdrop-blur-lg shadow-xl p-6 w-96">
            <h2 className="text-xl font-bold mb-4 text-center text-white">
              Add Product
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block mb-2 text-white">Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-2 w-full bg-white/10 text-white"
                  placeholder="Enter Product Name"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block mb-2 text-white">Description</label>
                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-2 w-full bg-white/10 text-white"
                  placeholder="Enter Description"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block mb-2 text-white">Price</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-2 w-full bg-white/10 text-white"
                  placeholder="Enter Price"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block mb-2 text-white">Stock</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  className="border border-gray-300 rounded-md p-2 w-full bg-white/10 text-white"
                  placeholder="Enter Stock"
                  required
                />
              </div>

              <div className="mb-4">
                <label className="block mb-2 text-white">Category</label>
                <select
                  name="categoryId"
                  value={formData.categoryId}
                  onChange={handleChange}
                  className="w-full h-8 bg-white/10 text-white"
                >
                  <option value="" disabled>
                    Select Category
                  </option>
                  {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                      {category.categoryName}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block mb-2 text-white">Supplier</label>
                <select
                  name="supplierId"
                  value={formData.supplierId}
                  onChange={handleChange}
                  className="w-full h-8 bg-white/10 text-white"
                >
                  <option value="" disabled>
                    Select Supplier
                  </option>
                  {suppliers.map((supplier) => (
                    <option key={supplier._id} value={supplier._id}>
                      {supplier.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-between mt-3">
                <button
                  type="submit"
                  className="bg-blue-500/70 text-white rounded-md px-4 py-2 shadow-md"
                >
                  {editingProduct ? "Update":"Create"}
                </button>
                <button
                  type="button"
                  className="bg-red-500/70 text-white rounded-md px-4 py-2 shadow-md"
                  onClick={closeAddModal}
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

export default Products;
