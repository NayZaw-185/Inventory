import React, { useState, useEffect } from "react";
import axios from "axios";

const User = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    address: "",
    role: "",
  });
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("pos-token");

  // Fetch Users
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get("http://localhost:3000/api/users", {
        headers: { token:token },
      });
      console.log("API Response:", response.data);
      console.log(users)
      // Handle different possible response structures
      if (Array.isArray(response.data)) {
        setUsers(response.data);
      } else if (response.data.data) {
        setUsers(response.data.data);
      } else if (response.data.users) {
        setUsers(response.data.users);
      } else {
        setUsers([]);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Add User
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        "http://localhost:3000/api/users/add",
        formData,
        { headers: { token:token } }
      );

      if (response.data.success) {
        alert("User added successfully");
        setFormData({ name: "", email: "", password: "", address: "", role: "" });
        fetchUsers();
      } else {
        alert("Error adding user");
      }
    } catch (error) {
      console.error("Error adding user:", error);
      alert("Error adding user");
    }
  };

  // Delete User
  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/users/${id}`, {
        headers: { token:token },
      });
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };

  // Filtered users for search
  const filteredUsers = users.filter((u) =>
    u.name?.toLowerCase().includes(search.toLowerCase()) ||
    u.email?.toLowerCase().includes(search.toLowerCase()) ||
    u.role?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="w-full max-w-6xl flex flex-col gap-8 p-6 m-auto">
      <div className="text-2xl font-bold text-white text-center">User Management</div>

      {/* Add User Form */}
      <div className="flex-1">
        <div className="bg-white/25 backdrop-blur-lg border border-white/25 rounded-2xl shadow-lg p-6 flex flex-col items-center">
          <h2 className="text-2xl font-bold mb-4 text-blue-500/80">Add Users</h2>
          <form className="space-y-4 w-full" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              value={formData.name}
              placeholder="User Name"
              className="w-full p-3 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 text-base backdrop-blur-sm shadow-inner"
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              placeholder="Enter Email"
              className="w-full p-3 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 text-base backdrop-blur-sm shadow-inner"
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              placeholder="Enter Password"
              className="w-full p-3 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 text-base backdrop-blur-sm shadow-inner"
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
            <input
              type="text"
              name="address"
              value={formData.address}
              placeholder="Enter Address"
              className="w-full p-3 rounded-xl border border-white/40 bg-white/20 text-white placeholder-gray-200 text-base backdrop-blur-sm shadow-inner"
              onChange={(e) => setFormData({ ...formData, address: e.target.value })}
            />
            <select
              name="role"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="border w-full p-2 rounded-md"
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="customer">Customer</option>
            </select>
            <button
              type="submit"
              className="mt-4 w-full p-3 rounded-xl bg-blue-500/40 text-lg font-semibold hover:bg-blue-500/60 transition backdrop-blur-sm shadow-md text-white"
            >
              Add User
            </button>
          </form>
        </div>
      </div>

      {/* Users Table */}
      <div className="flex-1">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-white/30 rounded-lg p-2 w-full text-white bg-white/10 placeholder-gray-300 backdrop-blur-md mb-3"
        />
        <div className="bg-white/25 backdrop-blur-lg border border-white/25 rounded-2xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-center mb-4 text-green-300">Users</h2>
          {loading ? (
            <div className="text-center text-gray-300">Loading...</div>
          ) : (
            <div className="overflow-auto max-h-60">
              <table className="w-full border-collapse border border-white/30 text-white text-base">
                <thead>
                  <tr className="bg-white/20">
                    <th className="border border-white/30 p-3">S No.</th>
                    <th className="border border-white/30 p-3">Name</th>
                    <th className="border border-white/30 p-3">Email</th>
                    <th className="border border-white/30 p-3">Address</th>
                    <th className="border border-white/30 p-3">Role</th>
                    <th className="border border-white/30 p-3">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.length > 0 ? (
                    filteredUsers.map((user, index) => {
                      const userId = user._id || user.id;
                      return (
                        <tr key={userId} className="hover:bg-white/10">
                          <td className="border border-white/30 p-3">{index + 1}</td>
                          <td className="border border-white/30 p-3">{user.name}</td>
                          <td className="border border-white/30 p-3">{user.email}</td>
                          <td className="border border-white/30 p-3">{user.address}</td>
                          <td className="border border-white/30 p-3">{user.role}</td>
                          <td className="border border-white/30 p-3 flex gap-2 justify-center">
                            <button
                              className="px-3 py-2 rounded-xl bg-red-500/40 hover:bg-red-500/60 transition text-white shadow"
                              onClick={() => handleDelete(userId)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center p-4 text-white/70">
                        No User found.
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
  );
};

export default User;
