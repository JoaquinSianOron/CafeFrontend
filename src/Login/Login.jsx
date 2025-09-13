// src/pages/Login.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const irAlHome = () => {
    navigate("/home"); // Ruta que debe estar definida en tu router
  };

  return (
    <div className="flex h-screen font-sans">
      {/* Lado izquierdo con color */}
      <div className="w-1/2 bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
        <h1 className="text-white text-5xl font-bold">Bienvenido ☕</h1>
      </div>

      {/* Lado derecho blanco con el login */}
      <div className="w-1/2 flex items-center justify-center bg-white">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            irAlHome();
          }}
          className="bg-white p-10 rounded shadow-lg w-full max-w-md"
        >
          <h2 className="text-3xl font-semibold mb-8 text-center text-gray-800">Iniciar Sesión</h2>

          <label className="block mb-2 text-gray-600">Correo:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="ejemplo@email.com"
            required
          />

          <label className="block mb-2 text-gray-600">Contraseña:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 border border-gray-300 rounded mb-6 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="********"
            required
          />

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white p-3 rounded font-medium transition duration-300"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
