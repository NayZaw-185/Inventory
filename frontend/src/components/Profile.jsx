import React, { useEffect, useState } from "react";
import axios from "axios";

const Profile = () => {
  const token = localStorage.getItem("pos-token");
  const [edit, setEdit] = useState(false);
  const [user, setUser] = useState({
    name: "",
    email: "",
    address: "",
    password: "",
  });

  const fetchUser = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/users/profiles", {
        headers: { token },
      });
      if (response.data.success) {
        setUser({
          name: response.data.user.name,
          email: response.data.user.email,
          address: response.data.user.address,
          password: "",
        });
      }
    } catch (error) {
      console.log("Error Fetching User", error);
      alert("Error Fetching user Profile ! , Please Try Again");
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const handlesubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.put(
        "http://localhost:3000/api/users/profiles",
        user,
        { headers: { token } }
      );
      if (response.data.success) {
        alert("Profile Update Successfully");
        setEdit(false);
      } else {
        alert("Failed To Update Profile");
      }
    } catch (error) {
      console.log("Error Updating Profile", error);
      alert("Error Updating Profile ! ,Please Try Again");
    }
  };

  return (
    <div className="m-auto flex justify-center items-center ">
      <form
        className="w-[400px] h-auto border-collapse rounded-xl mt-4 backdrop-blur-xl bg-white/10 shadow-indigo-400 shadow-lg"
        onSubmit={handlesubmit}
      >
        <h2 className="font-bold text-xl text-white text-center pt-2">
          User Profile
        </h2>

        {/* Name */}
        <div className="mb-4 mt-2 flex justify-center items-center">
          <label className="block text-sm font-medium text-white mb-1 mr-6">
            Name:
          </label>
          <input
            type="text"
            name="name"
            disabled={!edit}
            value={user.name}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
            className="border border-gray-300 rounded-md p-2 w-auto bg-white/10 text-white"
          />
        </div>

        {/* Email */}
        <div className="mb-4 mt-4 flex justify-center items-center">
          <label className="block text-sm font-medium text-white mb-1 mr-7">
            Email:
          </label>
          <input
            type="text"
            name="email"
            disabled={!edit}
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            className="border border-gray-300 rounded-md p-2 w-auto bg-white/10 text-white"
          />
        </div>

        {/* Address */}
        <div className="mb-4 mt-4 flex justify-center items-center">
          <label className="text-sm font-medium text-white mb-1 mr-3">
            Address:
          </label>
          <input
            type="text"
            name="address"
            disabled={!edit}
            value={user.address}
            onChange={(e) => setUser({ ...user, address: e.target.value })}
            className="border border-gray-300 rounded-md p-2 w-auto bg-white/10 text-white"
          />
        </div>

        {/* Password (only if editing) */}
        {edit && (
          <div className="mb-4 mt-4 flex justify-center items-center">
            <label className="text-sm font-medium text-white mb-1 mr-2">
              Password:
            </label>
            <input
              type="password"
              name="password"
              onChange={(e) => setUser({ ...user, password: e.target.value })}
              placeholder="Enter New Password"
              className="border border-gray-300 rounded-md p-2 w-auto bg-white/10 text-white"
            />
          </div>
        )}

        {/* Buttons */}
        {!edit ? (
          <button
            type="button"
            onClick={() => setEdit(true)}
            className="border border-gray-300 rounded-md p-2 bg-blue-500/50 text-white ml-40 mb-2"
          >
            Edit Profile
          </button>
        ) : (
          <div className="flex justify-center gap-4 mb-4">
            <button
              type="submit"
              className="border border-gray-300 rounded-md p-2 bg-green-400/30 text-white"
            >
              Save Changes
            </button>
            <button
              type="button"
              onClick={() => setEdit(false)}
              className="border border-gray-300 rounded-md p-2 bg-red-400/30 text-white"
            >
              Cancel
            </button>
          </div>
        )}
      </form>
    </div>
  );
};

export default Profile;
