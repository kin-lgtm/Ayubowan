import { Link } from 'react-router-dom';
import { Filter } from 'lucide-react';
import { products } from '../data/productsData';
import { useState } from 'react';

export default function Products() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];
  
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-900 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            
            <h1 className="text-5xl font-bold mb-4">Our Products</h1>
            <p className="text-xl text-amber-100 max-w-2xl mx-auto">
              Discover authentic Sri Lankan products - from premium teas to traditional handicrafts
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-red-900" />
            <span className="font-semibold text-gray-700">Filter by Category:</span>
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-red-900 text-white'
                    : 'bg-white text-gray-700 border border-gray-300 hover:border-amber-500'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group"
            >
              {/* Product Image */}
              <div className="relative aspect-square bg-gray-200 overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.src = '/api/placeholder/400/400';
                  }}
                />
                {/* {product.inStock && (
                  <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1">
                    IN STOCK
                  </div>
                )} */}
              </div>

              {/* Product Info */}
              <div className="p-4">
                {/* Product Name */}
                <h3 className="text-center font-bold text-gray-900 mb-3 uppercase text-sm">
                  {product.name}
                </h3>

                {/* View More Button */}
                <Link
                  to={`/products/${product.id}`}
                  className="block w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 text-center transition-all duration-300 uppercase text-sm"
                >
                  VIEW MORE
                </Link>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found in this category.</p>
          </div>
        )}
      </section>

      
    </div>
  );
}
