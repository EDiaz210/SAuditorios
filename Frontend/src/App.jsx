import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router";
import { AuthProvider, useAuth } from "./context/AuthContext";
import Layout from "./layout/Layout";
import Login from "./pages/Login";
import Dashboard from "./layout/Dashboard";
import Conferencistas from "./pages/Conferencistas";
import Auditorios from "./pages/Auditorios";
import Reservas from "./pages/Reservas";

function PrivateRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
      <Router>
        <AuthProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="conferencistas" element={<Conferencistas />} />
            <Route path="auditorios" element={<Auditorios />} />
            <Route path="reservas" element={<Reservas />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
        </AuthProvider>
      </Router>
  );
}
