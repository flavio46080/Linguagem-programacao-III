import { Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ProtectedRoute from "./components/ProtectedRoute";
import AppLayout from "./components/AppLayout";
import Home from "./pages/Home";
import Busca from "./pages/Busca";
import Biblioteca from "./pages/Biblioteca";
import PlaylistDetalhe from "./pages/PlaylistDetalhe";
import Curtidas from "./pages/Curtidas";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {
  return (
    <>
      <Routes>
        {/* Rotas protegidas: sem token no LocalStorage, vai para /login */}
        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Home />} />
          <Route path="buscar" element={<Busca />} />
          <Route path="biblioteca" element={<Biblioteca />} />
          <Route path="playlists/:id" element={<PlaylistDetalhe />} />
          <Route path="curtidas" element={<Curtidas />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <ToastContainer position="bottom-right" autoClose={2000} theme="dark" />
    </>
  );
}

export default App;
