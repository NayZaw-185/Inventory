import "./App.css";
import {
  BrowserRouter as Router,
  Routes,
  Route,
} from "react-router";
import Root from "./utils/Root.jsx";
import Login from "./pages/login.jsx";
import ProtectedRoutes from "./utils/ProtectedRoute.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Categories from "./components/Catagories.jsx";
import Supplier from "./components/Supplier.jsx";
import Products from "./components/Products.jsx";
import Logout from "./components/logout.jsx";
import User from "./components/User.jsx";
import CustomerProducts from "./components/CustomerProducts.jsx";
import Orders from "./components/Orders.jsx";
import Profile from "./components/Profile.jsx";
import Summary from "./components/Summary.jsx";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Root />}></Route>
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoutes requireRole={['admin']}>
             <Dashboard />
            </ProtectedRoutes>
          }
        >
            <Route index
            
            element={<Summary/>}>

            </Route>
            <Route path='categories'
            element={<Categories />}>

            </Route>
            <Route path='products'
            element={<Products/>}>

            </Route>
            <Route path='suppliers'
            element={<Supplier/>}>

            </Route>
            <Route path='orders'
            element={<Orders/>}>

            </Route>
            <Route path='users'
            element={<User/>}>

            </Route>
            <Route path='profile'
            element={<Profile/>}>

            </Route>
            <Route path='logout'
            element={<Logout />}>
            </Route>

        </Route>
        <Route
          path="/customer-dashboard"
          element={
           <Dashboard/>
          }
        >
          <Route index element={<CustomerProducts/>}></Route>
          <Route path="orders" element={<Orders/>}></Route>
           <Route path="logout" element={<Logout/>}></Route>
           <Route path="profile" element={<Profile/>}></Route>
        </Route>
        <Route path="/login" element={<Login />}></Route>
        <Route
          path="/unauthorized"
          element={
            <p className="font-bold text-2xl mt-20 ml-20">
              You are not authorized to view this page.
            </p>
          }
        ></Route>
      </Routes>
    </Router>
  );
}

export default App;
