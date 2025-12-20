import React, { useState } from 'react';
import ProductGridItem from './ProductGridItem';
import './ProductGrid.css';

const ProductGrid = ({ products }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    // In a real app, you would navigate to product detail page
    console.log('Product clicked:', product);
  };

  if (!products || products.length === 0) {
    return (
      <div className="no-products">
        <p>No products found</p>
      </div>
    );
  }

  return (
    <>
      <div className="products-container">
        {products.map((product) => (
          <ProductGridItem 
            key={product.id} 
            product={product} 
            onClick={handleProductClick}
            isBestSeller={product.isBestSeller}
          />
        ))}
      </div>
    </>
  );
};

export default ProductGrid;