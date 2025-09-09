import React, { useState, useEffect } from "react";
import axios from "axios";

const Supplier = () => {
  const [addEditModel, setAddEditModel] = useState(false);
  const [editingSupplier, setEditingSupplier] = useState(null);
  const token = localStorage.getItem("pos-token");

  const [suppliers, setSuppliers] = useState([]);
  const [filterSupplier, setFilterSupplier] = useState([]);
  const [loading, setLoading] = useState(true);

  const [formdata, setFormdata] = useState({
    name: "",
    email: "",
    number: "",
    address: ""
  });

  const fetchSuppliers = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/supplier", {
        headers: { token:token },
      });
      setSuppliers(response.data.suppliers || []);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching suppliers:", error.message);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSuppliers();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormdata((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingSupplier) {
        // Editing
        const response = await axios.put(
          `http://localhost:3000/api/supplier/${editingSupplier._id}`,
          formdata,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (response.data?.success) {
          alert("Supplier updated successfully");
          fetchSuppliers();
          closeModal();
        } else {
          alert("Failed to update supplier. Try again.");
        }
      } else {
        // Adding
        const response = await axios.post(
          "http://localhost:3000/api/supplier/add",
          formdata,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        if (response.data?.success) {
          alert("Supplier added successfully");
          fetchSuppliers();
          closeModal();
        } else {
          alert("Failed to add supplier. Try again.");
        }
      }
    } catch (error) {
      console.error("Error submitting supplier:", error.message);
      alert("Could not connect to server.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this supplier?")) return;
    try {
      await axios.delete(`http://localhost:3000/api/supplier/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setSuppliers((prev) => prev.filter((s) => s._id !== id));
      setFilterSupplier((prev) => prev.filter((s) => s._id !== id));
    } catch (error) {
      console.error("Error deleting supplier:", error.message);
    }
  };

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    if (value === "") {
      setFilterSupplier([]);
    } else {
      setFilterSupplier(
        suppliers.filter(
          (supplier) =>
            supplier.name.toLowerCase().includes(value) ||
            supplier.email.toLowerCase().includes(value) ||
            supplier.number.toLowerCase().includes(value) ||
            supplier.address.toLowerCase().includes(value)
        )
      );
    }
  };

  const openAddModal = () => {
    setFormdata({ name: "", email: "", number: "", address: "" });
    setEditingSupplier(null);
    setAddEditModel(true);
  };

  const openEditModal = (supplier) => {
    setFormdata({
      name: supplier.name,
      email: supplier.email,
      number: supplier.number,
      address: supplier.address,
    });
    setEditingSupplier(supplier);
    setAddEditModel(true);
  };

  const closeModal = () => {
    setFormdata({ name: "", email: "", number: "", address: "" });
    setEditingSupplier(null);
    setAddEditModel(false);
  };

  return (
    <div className="w-full h-full flex flex-col gap-4 p-6 bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl shadow-lg backdrop-blur-xl">
      <h1 className="text-3xl font-bold text-center text-white drop-shadow-md">
        Supplier Management
      </h1>

      <div className="flex justify-between items-center">
        <input
          type="text"
          className="border border-white/30 rounded-lg p-2 w-72 text-white bg-white/10 placeholder-gray-300 backdrop-blur-md"
          placeholder="Search Supplier..."
          onChange={handleSearch}
        />
        <button
          className="bg-blue-500/70 hover:bg-blue-500/90 text-white rounded-lg px-4 py-2 shadow-md backdrop-blur-md"
          onClick={openAddModal}
        >
          Add Supplier
        </button>
      </div>

      {loading ? (
        <div className="text-white">Loading.......</div>
      ) : (
        <table className="w-full border-collapse rounded-xl overflow-hidden mt-4 backdrop-blur-xl bg-white/10">
          <thead>
            <tr className="bg-white/20 text-white">
              <th className="p-3 border-b border-white/20">#</th>
              <th className="p-3 border-b border-white/20">Supplier Name</th>
              <th className="p-3 border-b border-white/20">Email</th>
              <th className="p-3 border-b border-white/20">Phone Number</th>
              <th className="p-3 border-b border-white/20">Address</th>
              <th className="p-3 border-b border-white/20">Actions</th>
            </tr>
          </thead>
          <tbody className="text-center">
            {(filterSupplier.length > 0 ? filterSupplier : suppliers).map(
              (supplier, index) => (
                <tr
                  key={supplier._id}
                  className="hover:bg-white/20 transition rounded-lg"
                >
                  <td className="p-3 border-b border-white/20 text-white">{index + 1}</td>
                  <td className="p-3 border-b border-white/20 text-white">{supplier.name}</td>
                  <td className="p-3 border-b border-white/20 text-white">{supplier.email}</td>
                  <td className="p-3 border-b border-white/20 text-white">{supplier.number}</td>
                  <td className="p-3 border-b border-white/20 text-white">{supplier.address}</td>
                  <td className="p-3 border-b border-white/20 text-center space-x-2">
                    <button
                      className="px-3 py-1 bg-yellow-400/50 hover:bg-yellow-400/90 text-black font-medium rounded-lg shadow-md backdrop-blur-sm transition cursor-pointer"
                      onClick={() => openEditModal(supplier)}
                    >
                      Edit
                    </button>
                    <button
                      className="px-3 py-1 bg-red-500/50 hover:bg-red-500/90 text-white font-medium rounded-lg shadow-md backdrop-blur-sm transition cursor-pointer"
                      onClick={() => handleDelete(supplier._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              )
            )}
          </tbody>
        </table>
      )}

      {/* Add/Edit Modal */}
      {addEditModel && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center">
          <div className="rounded-xl border border-white/40 bg-white/20 text-black placeholder-white text-base backdrop-blur-lg shadow-xl p-6 w-96">
            <h2 className="text-xl font-bold mb-4 text-center text-white">
              {editingSupplier ? "Edit Supplier" : "Add Supplier"}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="mb-4">
                <label className="block mb-2 text-white">Supplier Name</label>
                <input
                  type="text"
                  onChange={handleChange}
                  name="name"
                  value={formdata.name}
                  className="border border-gray-300 rounded-md p-2 w-full bg-white/10 text-white"
                  placeholder="Enter Supplier Name"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block mb-2 text-white">Email</label>
                <input
                  type="email"
                  name="email"
                  onChange={handleChange}
                  value={formdata.email}
                  className="border border-gray-300 rounded-md p-2 w-full bg-white/10 text-white"
                  placeholder="Enter Email"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block mb-2 text-white">Supplier Phone</label>
                <input
                  type="text"
                  name="number"
                  onChange={handleChange}
                  value={formdata.number}
                  className="border border-gray-300 rounded-md p-2 w-full bg-white/10 text-white"
                  placeholder="Enter Phone Number"
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block mb-2 text-white">Address</label>
                <input
                  type="text"
                  name="address"
                  onChange={handleChange}
                  value={formdata.address}
                  className="border border-gray-300 rounded-md p-2 w-full bg-white/10 text-white"
                  placeholder="Enter Address"
                  required
                />
              </div>
              <div className="flex justify-between">
                <button
                  type="submit"
                  className="bg-blue-500/70 text-white rounded-md px-4 py-2 shadow-md"
                >
                  {editingSupplier ? "Save Changes" : "Save"}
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

export default Supplier;
