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

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleFile = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;
    if (selected.size > 5 * 1024 * 1024) {
      setError('Image trop grande (max 5 Mo)');
      return;
    }
    setError('');
    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('password', password);
    if (file) formData.append('avatar', file);

    try {
      await api.post('/auth/register', formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur réseau ou fichier invalide');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <NavBar />
    <div className="min-h-[80vh] flex items-center justify-center p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm flex flex-col gap-4">
        <h2 className="text-3xl font-bold bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
          Inscription
        </h2>

        {/* Avatar picker with round preview */}
        <div className="flex items-center gap-4">
          <div className="avatar">
            <div className="w-20 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100 bg-base-200">
              {preview ? (
                <img src={preview} alt="aperçu" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-3xl opacity-40">
                  👤
                </div>
              )}
            </div>
          </div>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="file-input file-input-bordered file-input-sm w-full"
          />
        </div>

        <input
          placeholder="Nom"
          className={inputStyle}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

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
          {loading ? 'Envoi...' : "S'inscrire"}
        </button>

        <p className="text-center text-sm">
          Déjà un compte ?{' '}
          <Link
            to="/login"
            className={linkStyle}
          >
            Connectez-vous
          </Link>
        </p>
      </form>
    </div>
    </>
  );
}

export default Register;