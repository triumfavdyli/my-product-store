import React, { useEffect, useState } from 'react';
import { Navbar, Footer } from '../components';
import ProductCard from './ProductCard';
import { useDispatch } from 'react-redux';
import { addCart } from '../redux/action';


const Products = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  const dispatch = useDispatch();

  useEffect(() => {
    const fetchProducts = async () => {
      const res = await fetch('https://fakestoreapi.com/products');
      const data = await res.json();
      setProducts(data);

      const uniqueCategories = ['All', ...new Set(data.map((p) => p.category))];
      setCategories(uniqueCategories);
    };

    fetchProducts();
  }, []);

  const addProduct = (product) => {
    dispatch(addCart(product));
  };

  const filteredProducts =
    selectedCategory === 'All'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <>
      <Navbar />
      <div className="container my-4 text-center">
        <div
          style={{
            display: 'inline-block',
            position: 'relative',
            minWidth: '220px',
          }}
        >
          <select
            className="form-select shadow-sm border-dark fw-semibold"
            style={{
              borderRadius: '30px',
              padding: '10px 20px',
              textAlign: 'center',
              backgroundColor: '#fff',
              cursor: 'pointer',
            }}
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category, index) => (
              <option key={index} value={category}>
                {category.toUpperCase()}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          padding: '20px',
        }}
      >
        {filteredProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            addProduct={addProduct}
          />
        ))}
      </div>
      <Footer />
    </>
  )
}

export default Products