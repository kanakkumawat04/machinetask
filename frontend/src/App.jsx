import './App.css';
import { useState } from 'react';
import Login from './Login.jsx';
import Register from './Register.jsx';
import ProductForm from './ProductForm.jsx';
import ProductList from './ProductList.jsx';

function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));
  const [showRegister, setShowRegister] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setLoggedIn(false);
  };

  if (!loggedIn) {
    return (
      <div style={{ padding: '20px' }}>
        <h1>Welcome to Product Management</h1>
        {showRegister ? (
          <Register onRegister={() => setLoggedIn(true)} goToLogin={() => setShowRegister(false)} />
        ) : (
          <Login onLogin={() => setLoggedIn(true)} goToRegister={() => setShowRegister(true)} />
        )}
      </div>
    );
  }

  return (
    <div style={{ padding: '20px' }}>
      <h1>Welcome to Product Management</h1>
      <button onClick={handleLogout} style={{ marginBottom: '20px' }}>Logout</button>
      <ProductForm fetchProducts={() => {}} />
      <hr />
      <ProductList />
    </div>
  );
}

export default App;
