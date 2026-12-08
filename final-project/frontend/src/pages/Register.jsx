import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import AuthLayout from "../components/AuthLayout.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { authService, errorMessage } from "../services/api.js";

export default function Register() {
  const navigate = useNavigate();
  const { user, checking } = useAuth();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (checking) return <p className="center-message">Comprobando sesión...</p>;
  if (user) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    if (username.trim().length < 3 || username.trim().length > 30)
      return setError("El usuario debe tener entre 3 y 30 caracteres.");
    if (
      password.length < 8 ||
      !/[a-z]/.test(password) ||
      !/[A-Z]/.test(password) ||
      !/[0-9]/.test(password)
    ) {
      return setError(
        "La contraseña necesita 8 caracteres, una mayúscula, una minúscula y un número.",
      );
    }
    setLoading(true);
    try {
      await authService.signup({ username: username.trim(), password });
      navigate("/login", { state: { created: true }, replace: true });
    } catch (exception) {
      setError(errorMessage(exception));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Crear cuenta"
      description="Solo necesitas un usuario y una contraseña."
      footer={
        <>
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </>
      }
    >
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="username">Usuario</label>
        <input
          id="username"
          type="text"
          autoComplete="username"
          value={username}
          onChange={(event) => setUsername(event.target.value)}
          placeholder="Elige un usuario"
          maxLength={30}
        />
        <label htmlFor="password">Contraseña</label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Crea una contraseña"
        />
        <small>Al menos 8 caracteres, mayúscula, minúscula y número.</small>
        {error && (
          <p className="notice error" role="alert">
            {error}
          </p>
        )}
        <button className="button primary" type="submit" disabled={loading}>
          {loading ? "Creando..." : "Registrarme"}
        </button>
      </form>
    </AuthLayout>
  );
}
