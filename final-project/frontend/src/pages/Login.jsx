import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '../components/AuthLayout.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { authService, errorMessage } from '../services/api.js';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, checking, signIn } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (checking) return <p className="center-message">Comprobando sesión...</p>;
  if (user) return <Navigate to="/dashboard" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    if (!username.trim() || !password) return setError('Introduce tu usuario y contraseña.');
    setLoading(true);
    try {
      const response = await authService.login({ username: username.trim(), password });
      signIn(response);
      navigate('/dashboard', { replace: true });
    } catch (exception) {
      setError(errorMessage(exception));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout
      title="Iniciar sesión"
      description="Accede para ver tus tareas."
      footer={<>¿No tienes cuenta? <Link to="/register">Regístrate</Link></>}
    >
      {location.state?.created && <p className="notice success" role="status">Cuenta creada. Ya puedes entrar.</p>}
      <form className="form" onSubmit={handleSubmit} noValidate>
        <label htmlFor="username">Usuario</label>
        <input id="username" type="text" autoComplete="username" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Tu usuario" maxLength={30} />
        <label htmlFor="password">Contraseña</label>
        <input id="password" type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Tu contraseña" />
        {error && <p className="notice error" role="alert">{error}</p>}
        <button className="button primary" type="submit" disabled={loading}>{loading ? 'Entrando...' : 'Entrar'}</button>
      </form>
    </AuthLayout>
  );
}
