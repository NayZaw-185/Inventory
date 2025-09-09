import React, { useEffect ,useState} from "react";
import {
  FaBox,
  FaCog,
  FaHome,
  FaShoppingCart,
  FaSignOutAlt,
  FaTable,
  FaUsers,
  FaTruck,
} from "react-icons/fa";
import { NavLink, useSearchParams } from "react-router";
import {useAuth} from "../context/AuthContext.jsx"
const Sidebar = () => {
  const menuitems = [
    {
      name: "Dashboard",
      icon: <FaHome />,
      path: "/admin-dashboard",
      isParents: true,
    },
    {
      name: "Categories",
      icon: <FaTable />,
      path: "/admin-dashboard/categories",
      isParents: false,
    },
    {
      name: "Products",
      icon: <FaBox />,
      path: "/admin-dashboard/products",
      isParents: false,
    },
    {
      name: "Suppliers",
      icon: <FaTruck />,
      path: "/admin-dashboard/suppliers",
      isParents: false,
    },
    {
      name: "Orders",
      icon: <FaShoppingCart />,
      path: "/admin-dashboard/orders",
      isParents: false,
    },
    {
      name: "Users",
      icon: <FaUsers />,
      path: "/admin-dashboard/users",
      isParents: false,
    },
    {
      name: "Profile",
      icon: <FaCog />,
      path: "/admin-dashboard/profile",
      isParents: false,
    },
    {
      name: "Logout",
      icon: <FaSignOutAlt />,
      path: "/admin-dashboard/logout",
      isParents: false,
    },
  ];
  const customerItems=[
    {
      name: "Products",
      icon: <FaBox />,
      path: "/customer-dashboard",
      isParents: true,
    }, 
     {
      name: "Orders",
      icon: <FaShoppingCart />,
      path: "/customer-dashboard/orders",
      isParents: false,
    },
    {
      name: "Profile",
      icon: <FaCog />,
      path: "/customer-dashboard/profile",
      isParents: false,
    },
   
    {
      name: "Logout",
      icon: <FaSignOutAlt />,
      path: "/customer-dashboard/logout",
      isParents: false,
    },

  ];
    const {user}=useAuth();
  const [menuLinks,setMenuLinks]=useState(customerItems);
  useEffect(()=>
  {
    if(user && user.role === "admin")
    {
        setMenuLinks(menuitems)
    }
  },[]
  )
  return (
    <div className="flex flex-col h-screen p-3  text-white w-16 md:w-64 fixed ">
      <div className="flex items-center justify-center mb-4 h-16">
        <span className="hidden md:block text-xl font-bold">Inventory Management</span>
        <span className="md:hidden font-bold text-xl">IMS</span>
      </div>
      <div>
        <ul className="space-y-2 p-2">
          {menuLinks.map((item) => (
            <li key={item.name}>
              <NavLink
                end={item.isParents}
                className={({ isActive }) =>
                  isActive
                    ? "flex items-center p-2 rounded-lg hover:border shadow  bg-gradient-to-br backdrop:backdrop-blur-xl  transition-all duration-300  hover:shadow-2xl from-blue-500/1000 to-blue-500/1000 border-2 border-white"
                    : "flex items-center p-2 rounded-lg hover:border shadow  bg-gradient-to-br backdrop:backdrop-blur-xl  transition-all duration-300  hover:shadow-2xl from-gray-500/40 to-gray-500/40"
                }
                to={item.path}
              >
                <span className="text-xl p-5">{item.icon}</span>
                <span className="hidden md:block">{item.name}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
export default Sidebar;
