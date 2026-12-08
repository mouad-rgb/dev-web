import { useNavigate } from 'react-router-dom';
import useTheme from '../usetheme';

const themes = [
  'light', 'dark', 'cupcake', 'bumblebee', 'emerald', 'corporate',
  'synthwave', 'retro', 'cyberpunk', 'valentine', 'halloween', 'garden',
  'forest', 'aqua', 'lofi', 'pastel', 'fantasy', 'wireframe', 'black',
  'luxury', 'dracula', 'cmyk', 'autumn', 'business', 'acid', 'lemonade',
  'night', 'coffee', 'winter',
];

function Navbar() {
  const navigate = useNavigate();
  const [theme, setTheme] = useTheme();
  const user = JSON.parse(localStorage.getItem('user') || 'null');

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const avatarUrl = user?.avatar ? `http://localhost:5000${user.avatar}` : null;

  return (
    <div className="drawer">
      <input id="theme-drawer" type="checkbox" className="drawer-toggle" />

      {/* Page content = your navbar */}
      <div className="drawer-content">
        <nav className="navbar border-b border-base-300 px-4 sm:px-8">
          <div className="flex-none">
            <label
              htmlFor="theme-drawer"
              className="btn btn-ghost btn-circle"
              aria-label="Thèmes"
            >
              ☰
            </label>
          </div>

          <div className="flex-1">
            <h1 className="text-xl font-bold bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
              To-do-app
            </h1>
          </div>

          {user && (
            <>
              <div className="flex items-center gap-2">
              {/* Light/dark toggle */}
              <button
                onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                className="btn btn-ghost btn-circle"
                aria-label="Changer le thème"
              >
                {theme === 'dark' ? '☀️' : '🌙'}
              </button>

              {/* Profile dropdown */}
              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar"
                  aria-label="Profil"
                >
                  <div className="w-10 rounded-full ring-2 ring-primary ring-offset-2 ring-offset-base-100 bg-base-200 flex items-center justify-center">
                    {avatarUrl ? (
                      <img src={avatarUrl} alt="avatar" />
                    ) : (
                      <span className="text-xl">👤</span>
                    )}
                  </div>
                </div>

                <div
                  tabIndex={0}
                  className="dropdown-content z-10 mt-3 w-64 rounded-box bg-base-100 p-4 shadow-xl border border-base-300"
                >
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="w-14 rounded-full ring-2 ring-secondary ring-offset-2 ring-offset-base-100 bg-base-200 flex items-center justify-center">
                        {avatarUrl ? (
                          <img src={avatarUrl} alt="avatar" />
                        ) : (
                          <span className="text-2xl">👤</span>
                        )}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold truncate">{user?.name}</p>
                      <p className="text-xs opacity-60 truncate">{user?.email}</p>
                    </div>
                  </div>

                  <div className="divider my-3"></div>

                  <button
                    onClick={logout}
                    className="btn btn-sm btn-error btn-outline w-full"
                  >
                    Déconnexion
                  </button>
                </div>
              </div>

              {/* Quitter button (hidden on small screens) */}
              <button
                onClick={logout}
                className="btn btn-sm border-none text-white hidden sm:inline-flex
                          bg-linear-to-r from-primary to-secondary
                          bg-size-[200%_100%] bg-left hover:bg-right
                          transition-[background-position] duration-500"
              >
                Quitter
              </button>
              </div>
            </>
          )}
        </nav>
      </div>

      {/* Side panel with themes */}
      <div className="drawer-side z-50">
        <label htmlFor="theme-drawer" aria-label="fermer" className="drawer-overlay"></label>
        <div className="menu bg-base-200 text-base-content min-h-full w-64 p-4">
          <h3 className="px-2 pb-3 text-lg font-bold">Thèmes</h3>
          <ul className="flex flex-col gap-1">
            {themes.map((t) => (
              <li key={t}>
                <button
                  onClick={() => setTheme(t)}
                  className={`capitalize ${theme === t ? 'menu-active font-bold' : ''}`}
                >
                  {t}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Navbar;