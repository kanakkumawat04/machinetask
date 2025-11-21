import { useEffect, useState } from 'react';
import API from './api.js'
import ProductDetails from './ProductDetails';

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);

  const fetchProducts = async () => {
    try {
      const res = await API.get('/getall');
      setProducts(res.data.product);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if (selected) return <ProductDetails product={selected} goBack={() => setSelected(null)} fetchProducts={fetchProducts} />;

  return (
    <div>
      <h2>Product List</h2>
      {products.map(p => (
        <div key={p._id} onClick={() => setSelected(p)} style={{ border: '1px solid gray', margin: '8px', padding: '10px' }}>
          <h3>{p.name}</h3>
          <p>Price: ₹{p.price}</p>
          <p>Category: {p.category}</p>
          <img src={`http://localhost:7000${p.image}`} alt={p.name} width={100} />
        </div>
      ))}
    </div>
  );
}
