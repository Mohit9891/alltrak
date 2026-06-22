import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import RiderForm from "./pages/RiderForm";
import RiderList from "./pages/RiderList";
import CompanyForm from "./pages/CompanyForm";
import Register from "./pages/Register";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/riders/add"
          element={
            <PrivateRoute>
              <RiderForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/riders/list"
          element={
            <PrivateRoute>
              <RiderList />
            </PrivateRoute>
          }
        />
        <Route
          path="/riders/edit/:id"
          element={
            <PrivateRoute>
              <RiderForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/companies/add"
          element={
            <PrivateRoute>
              <CompanyForm />
            </PrivateRoute>
          }
        />

        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
