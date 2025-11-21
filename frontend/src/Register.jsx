import { useState } from 'react';
import API from './api.js';

export default function Register({ onRegister, goToLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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
      const res = await API.post('http://localhost:7000/api/v1/register', formData);
      alert('Registered successfully. Please login.');
      goToLogin(); // Switch to login after registration
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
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
      <button type="submit">Register</button>
      <p>
        Already have an account? <span style={{ color: 'blue', cursor: 'pointer' }} onClick={goToLogin}>Login</span>
      </p>
    </form>
  );
}
