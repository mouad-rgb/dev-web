import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';
import NavBar from '../components/NavBar';

const inputStyle = `input input-bordered w-full
  !transition-[box-shadow,border-color] !duration-1000 ease-in-out
  hover:shadow-[0_0_15px] hover:shadow-primary/50
  focus:shadow-[0_0_15px] focus:shadow-primary/70
  focus:border-primary focus:outline-none`;

const buttonStyle = `btn border-none text-primary-content
  bg-linear-to-r from-primary to-secondary
  bg-size-[200%_100%] bg-left hover:bg-right
  transition-[background-position] duration-500`;

const linkStyle = `text-primary no-underline
  hover:underline underline-offset-4
  hover:text-secondary transition-colors duration-300`;



function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await api.post('/auth/login', { email, password });
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur réseau');
    } finally {
      setLoading(false);
    }
  };

return (
  <>
  <NavBar />
  <div className="min-h-[80vh] flex items-center justify-center p-4">
    <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-4">
      <h2 className="text-3xl font-bold">Connexion</h2>

      <input
        type="email"
        placeholder="Email"
        className={inputStyle}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Mot de passe"
        className={inputStyle}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      {error && (
        <div role="alert" className="alert alert-error py-2 text-sm">
          <span>{error}</span>
        </div>
      )}

      <button type="submit" className={buttonStyle} disabled={loading}>
        {loading && <span className="loading loading-spinner loading-sm"></span>}
        {loading ? 'Connexion...' : 'Se connecter'}
      </button>

      <p className="text-center text-sm">
        Pas de compte ?{' '}
        <Link
          to="/register"
          className={linkStyle}
        >
          Inscrivez-vous
        </Link>
      </p>
    </form>
  </div>
  </>
  
);
}

export default Login;