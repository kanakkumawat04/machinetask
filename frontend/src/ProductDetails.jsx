import { useState } from 'react';
import API from './api.js';

export default function ProductDetails({ product, goBack, fetchProducts }) {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ ...product, image: null });

  const handleChange = e => {
    const { name, value, type, checked, files } = e.target;
    if (type === 'file') setFormData({ ...formData, [name]: files[0] });
    else if (type === 'checkbox') setFormData({ ...formData, [name]: checked });
    else setFormData({ ...formData, [name]: value });
  };

  const handleUpdate = async () => {
    const data = new FormData();
    for (const key in formData) {
      data.append(key, formData[key]);
    }

    try {
      await API.put(`/update/${product._id}`, data, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem('token')}`,
          'Content-Type': 'multipart/form-data'
        }
      });
      alert('Product updated');
      fetchProducts();
      setEditing(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Error updating product');
    }
  };

  const handleDelete = async () => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await API.delete(`/delete/${product._id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem('token')}` }
      });
      alert('Product deleted');
      fetchProducts();
      goBack();
    } catch (err) {
      alert(err.response?.data?.message || 'Error deleting product');
    }
  };

  if (!editing) {
    return (
      <div>
        <button onClick={goBack}>Back</button>
        <h2>{product.name}</h2>
        <p>Price: ₹{product.price}</p>
        <p>Category: {product.category}</p>
        <p>In Stock: {product.inStock ? 'Yes' : 'No'}</p>
        <img src={`http://localhost:7000${product.image}`} alt={product.name} width={150} />
        <div>
          <button onClick={() => setEditing(true)}>Edit</button>
          <button onClick={handleDelete}>Delete</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => setEditing(false)}>Cancel</button>
      <input type="text" name="name" value={formData.name} onChange={handleChange} />
      <input type="number" name="price" value={formData.price} onChange={handleChange} />
      <input type="text" name="category" value={formData.category} onChange={handleChange} />
      <label>
        In Stock:
        <input type="checkbox" name="inStock" checked={formData.inStock} onChange={handleChange} />
      </label>
      <input type="file" name="image" onChange={handleChange} />
      <button onClick={handleUpdate}>Update</button>
    </div>
  );
}
