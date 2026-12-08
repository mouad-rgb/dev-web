import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/NavBar';

const inputStyle = `input input-bordered w-full
  !transition-[box-shadow,border-color] !duration-1000 ease-in-out
  hover:shadow-[0_0_15px] hover:shadow-primary/50
  focus:shadow-[0_0_15px] focus:shadow-primary/70
  focus:border-primary focus:outline-none`;

const buttonStyle = `btn border-none text-primary-content
  bg-linear-to-r from-primary to-secondary
  bg-size-[200%_100%] bg-left hover:bg-right
  transition-[background-position] duration-500`;

function Todos() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const { data } = await api.get('/todos');
        setTodos(data);
      } catch (err) {
        if (err.response?.status === 401 || err.response?.status === 403) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          navigate('/login');
        } else {
          setError('Impossible de charger les tâches');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchTodos();
  }, []);

  const addTodo = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    setError('');
    try {
      const { data } = await api.post('/todos', { title });
      setTodos([data, ...todos]); // new task on top
      setTitle('');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

  const deleteTodo = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-[80vh] flex justify-center p-4 pt-10">
        <div className="w-full max-w-xl flex flex-col gap-6">
          <h2 className="text-3xl font-bold bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
            Mes tâches
          </h2>

          <form onSubmit={addTodo} className="flex gap-2">
            <input
              placeholder="Nouvelle tâche..."
              className={inputStyle}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button type="submit" className={buttonStyle}>
              Ajouter
            </button>
          </form>

          {error && (
            <div role="alert" className="alert alert-error py-2 text-sm">
              <span>{error}</span>
            </div>
          )}

          {loading ? (
            <div className="flex justify-center">
              <span className="loading loading-spinner loading-md"></span>
            </div>
          ) : todos.length === 0 ? (
            <p className="text-center opacity-60">Aucune tâche pour le moment.</p>
          ) : (
            <ul className="flex flex-col gap-3">
              {todos.map((todo) => (
                <li
                  key={todo._id}
                  className="flex items-center justify-between rounded-lg border border-base-300 p-4
                             transition-shadow duration-500 hover:shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                >
                  <div>
                    <p className="font-medium">{todo.title}</p>
                    <p className="text-xs opacity-60">
                      Ajoutée le {new Date(todo.createdAt).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  <button
                    onClick={() => deleteTodo(todo._id)}
                    className="btn btn-sm btn-error btn-outline"
                  >
                    Supprimer
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
}

export default Todos;