import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";
import Navbar from "./Components/Navbar";
import ProtectedRoute from "./Components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Doctor from "./pages/Doctor";
import "./App.css";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />

        <main className="container">
          <Routes>
            <Route
              path="/login"
              element={<Login />}
            />

            <Route
              path="/register"
              element={<Register />}
            />

            <Route
              path="/doctor"
              element={
                <ProtectedRoute
                  allowedRoles={["ADMIN", "PATIENT"]}
                >
                  <Doctor />
                </ProtectedRoute>
              }
            />

            <Route
              path="/"
              element={<Navigate to="/doctor" replace />}
            />

            <Route
              path="*"
              element={<Navigate to="/doctor" replace />}
            />
          </Routes>
        </main>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
