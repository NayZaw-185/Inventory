import React, { useState, useEffect } from "react";
import axios from "axios";

const Categories = () => {
  const [categoryName, setCategoryName] = useState("");
  const [categoryDescription, setCategoryDescription] = useState("");
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editCategory, setEditCategory] = useState(null);
    const token = localStorage.getItem("pos-token");
  // Fetch all categories
  const fetchCategories = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/categories",{
        headers: { token:token },
      });
      setCategories(res.data.categories);
    } catch (error) {
      console.error("Error fetching categories:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // Add or Update Category
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editCategory) {
        await axios.put(`http://localhost:3000/api/categories/${editCategory._id}`, {
          categoryName,
          categoryDescription,
        }, {
            headers: { token },
        });
        headers: { token }
      } else {
        await axios.post("http://localhost:3000/api/categories/add", {
          categoryName,
          categoryDescription,
        }, {
          headers: {token}
        });
      }
      setCategoryName("");
      setCategoryDescription("");
      setEditCategory(null);
      fetchCategories();
    } catch (error) {
      console.error("Error saving category:", error);
    }
  };

  // Delete Category
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/categories/${id}`,{    headers: { token }, });
      fetchCategories();
    } catch (error) {
      if(error.response)
      {
        alert(error.response.data.message);
      }
      else
      alert("Error Deleting category.Please Try Again")
    }
  };

  // Edit Category
  const handleEdit = (category) => {
    setCategoryName(category.categoryName);
    setCategoryDescription(category.categoryDescription);
    setEditCategory(category);
  };

  const handleCancel = () => {
    setCategoryName("");
    setCategoryDescription("");
    setEditCategory(null);
  };

  return (
    <>
      <div className="w-full max-w-6xl flex flex-col gap-8 p-6 m-auto">

        <div className="text-2xl font-bold text-white text-center">Categories Management</div>
        <div className="flex-1">
          {/* <div className="text-2xl font-bold text-white">Categories Management</div> */}
          <div className="bg-white/25 backdrop-blur-lg border border-white/25 rounded-2xl shadow-lg p-6 flex flex-col items-center">
            <h2 className="text-2xl font-bold mb-4 text-blue-500/80">
              {editCategory ? "Edit Category" : "Add Category"}
            </h2>
            <form className="w-full" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Category Name"
                className="w-full p-3 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 text-base backdrop-blur-sm shadow-inner mb-5"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                required
              />
              <input
                type="text"
                placeholder="Category Description"
                className="w-full p-3 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 text-base backdrop-blur-sm shadow-inner"
                value={categoryDescription}
                onChange={(e) => setCategoryDescription(e.target.value)}
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="mt-4 flex-1 p-3 rounded-xl bg-blue-500/40 text-lg font-semibold hover:bg-blue-500/60 transition backdrop-blur-sm shadow-md text-white"
                >
                  {editCategory ? "Save Changes" : "Add Category"}
                </button>
                {editCategory && (
                  <button
                    type="button"
                    className="mt-4 flex-1 p-3 rounded-xl bg-red-500/40 text-lg font-semibold hover:bg-red-500/60 transition backdrop-blur-sm shadow-md text-white"
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Categories Table */}
        <div className="flex-1">
          <div className="bg-white/25 backdrop-blur-lg border border-white/25 rounded-2xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-center mb-4 text-green-300">
              Categories
            </h2>
            {loading ? (
              <div className="text-center text-gray-300">Loading...</div>
            ) : (
              <div className="overflow-auto max-h-60">
                <table className="w-full border-collapse border border-white/30 text-white text-base">
                  <thead>
                    <tr className="bg-white/20">
                      <th className="border border-white/30 p-3">S No.</th>
                      <th className="border border-white/30 p-3">Category Name</th>
                      <th className="border border-white/30 p-3">Description</th>
                      <th className="border border-white/30 p-3">Action</th>
                    </tr>
                  </thead>
                  <tbody className="">
                    {categories.map((category, index) => (
                      <tr key={category._id} className="hover:bg-white/10">
                        <td className="border border-white/30 p-3">{index + 1}</td>
                        <td className="border border-white/30 p-3">{category.categoryName}</td>
                        <td className="border border-white/30 p-3">{category.categoryDescription}</td>
                        <td className="border border-white/30 p-3 flex gap-2 justify-center">
                          <button
                            className="px-3 py-2 rounded-xl bg-blue-500/40 hover:bg-blue-500/60 transition text-white shadow"
                            onClick={() => handleEdit(category)}
                          >
                            Edit
                          </button>
                          <button
                            className="px-3 py-2 rounded-xl bg-red-500/40 hover:bg-red-500/60 transition text-white shadow"
                            onClick={() => handleDelete(category._id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                    {categories.length === 0 && (
                      <tr>
                        <td colSpan={4} className="text-center p-4 text-white/70">
                          No categories found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
      </>
  );
};

export default Categories;
