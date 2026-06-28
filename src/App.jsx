import { Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Booking from "./components/Booking";
import AdminLogin from "./pages/AdminLogin";
import AdminBookings from "./components/AdminBookings";

function App() {
  return (
    <Routes>
      {/* Website */}
      <Route
        path="/"
        element={
          <>
            <Navbar />
            <Home />
            <Booking />
          </>
        }
      />

      {/* Admin Login */}
      <Route
        path="/admin"
        element={<AdminLogin />}
      />

      {/* Protected Admin Dashboard */}
      <Route
        path="/admin/dashboard"
        element={
          localStorage.getItem("admin") === "true" ? (
            <AdminBookings />
          ) : (
            <Navigate to="/admin" replace />
          )
        }
      />
    </Routes>
  );
}

export default App;