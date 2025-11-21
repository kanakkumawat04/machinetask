import { useState } from 'react';
import API from './api.js';

export default function ProductForm({ fetchProducts }) {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category: '',
    inStock: true,
    image: null
  });

  const handleChange = e => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file') {
      setFormData({ ...formData, [name]: files[0] });
    } else if (type === 'checkbox') {
      setFormData({ ...formData, [name]: checked });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!formData.name || !formData.price || !formData.category || !formData.image) {
      return alert('All fields are required');
    }

    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }

    try {
      await API.post('/create', data, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      alert('Product created');
      setFormData({ name: '', price: '', category: '', inStock: true, image: null });
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || 'Error creating product');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} />
      <input type="number" name="price" placeholder="Price" value={formData.price} onChange={handleChange} />
      <input type="text" name="category" placeholder="Category" value={formData.category} onChange={handleChange} />
      <label>
        In Stock:
        <input type="checkbox" name="inStock" checked={formData.inStock} onChange={handleChange} />
      </label>
      <input type="file" name="image" onChange={handleChange} />
      <button type="submit">Add Product</button>
    </form>
  );
}
