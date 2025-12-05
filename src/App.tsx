import { Router, Route } from 'wouter';
import './App.css';
import Login from './Component/Login';
import PostsPage from './Component/PostsPage';
import { useStore } from './store';

function App() {
  const { user, logout } = useStore();
  
  return (
    <Router>
      <Route path="/" component={Login} />
      <Route path="/posts">
        {() => (
          <div>
            {user && (
              <div>
                <h1>Bienvenido {user.name}</h1>
                <button onClick={logout}>Logout</button>
              </div>
            )}
            <PostsPage />
          </div>
        )}
      </Route>
    </Router>
  );
}

export default App;
