import { useState } from 'react';
import API from './api.js';

export default function Login({ onLogin, goToRegister }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleChange = e => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      return alert('All fields are required');
    }

    try {
      const res = await API.post('http://localhost:7000/api/v1/login', formData);
      localStorage.setItem('token', res.data.token);
      alert('Login successful');
      onLogin();
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input
        type="email"
        name="email"
        placeholder="Email"
        value={formData.email}
        onChange={handleChange}
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={formData.password}
        onChange={handleChange}
      />
      <button type="submit">Login</button>
      <p>
        Don't have an account? <span style={{ color: 'blue', cursor: 'pointer' }} onClick={goToRegister}>Register</span>
      </p>
    </form>
  );
}
