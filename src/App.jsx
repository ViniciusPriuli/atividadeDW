import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      
      if (!response.ok) {
        throw new Error('Falha ao carregar os dados da API');
      }

      const data = await response.json();
      // Pegamos apenas os 10 primeiros para não poluir a tela
      setPosts(data.slice(0, 10)); 
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="container">
      <header>
        <h1>Lista de Posts</h1>
        <button className="reload-btn" onClick={fetchPosts}>
          Recarregar dados
        </button>
      </header>

      {loading && <p className="status-msg">Carregando...</p>}
      
      {error && (
        <div className="error-box">
          <p>Erro: {error}</p>
          <button onClick={fetchPosts}>Tentar novamente</button>
        </div>
      )}

      {!loading && !error && (
        <div className="posts-grid">
          {posts.map((post) => (
            <div key={post.id} className="post-card">
              <span className="post-id"># {post.id}</span>
              <h2>{post.title}</h2>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;