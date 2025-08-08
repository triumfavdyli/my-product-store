import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const truncateText = (text, maxLength) => {
  if (!text) return '';
  return text.length > maxLength
    ? text.substring(0, maxLength - 3) + '...'
    : text;
};

const ProductCard = ({ product, addProduct }) => {
  const [isAvailable, setIsAvailable] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState('');

  useEffect(() => {
    if (product.variants && product.variants.length > 0) {
      setSelectedVariant(product.variants[0]);
    } else {
      setSelectedVariant('');
    }
    setIsAvailable(Math.random() > 0.3);
  }, [product]);

  const handleAddToCart = () => {
    addProduct({ ...product, variant: selectedVariant });
  };

  return (
    <div className="card mx-3 my-3" style={{ width: '18rem' }}>
      <img
        src={product.image}
        className="card-img-top p-3"
        alt={product.title}
        style={{ height: '300px', objectFit: 'contain' }}
      />
      <div className="card-body text-center">
        <h5 className="card-title" title={product.title}>
          {truncateText(product.title, 30)}
        </h5>

        <p className="card-text text-muted" style={{ minHeight: '3rem' }}>
          {truncateText(product.description, 80)}
        </p>

        <p className="card-text h5">${product.price.toFixed(2)}</p>

        {product.variants && product.variants.length > 0 && (
          <select
            className="form-select mb-3"
            aria-label="Variants"
            value={selectedVariant}
            onChange={(e) => setSelectedVariant(e.target.value)}
          >
            {product.variants.map((variant, i) => (
              <option key={i} value={variant}>
                {variant}
              </option>
            ))}
          </select>
        )}

        <div style={{ marginTop: 'auto' }}>
          <div
            className="d-flex justify-content-center align-items-center"
            style={{
              minHeight: '48px',
              gap: '8px', 
              width: '100%',
            }}
          >
            {isAvailable ? (
              <>
                <Link
                  to={`/product/${product.id}`}
                  className="btn btn-dark flex-fill"
                >
                  Buy Now
                </Link>
                <button
                  className="btn btn-outline-dark flex-fill"
                  onClick={handleAddToCart}
                >
                  Add to Cart
                </button>
              </>
            ) : (
              <span className="text-danger fw-bold w-100 text-center">
                Out of Stock
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
