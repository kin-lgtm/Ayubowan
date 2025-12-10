import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, CheckCircle, ShoppingBag } from 'lucide-react';
import { products } from '../data/productsData';
import { useState } from 'react';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Link to="/products" className="text-red-900 hover:text-amber-600 font-semibold">
            ← Back to Products
          </Link>
        </div>
      </div>
    );
  }

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-white">
      {/* Breadcrumb */}
      <section className="bg-gray-100 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate('/products')}
            className="inline-flex items-center gap-2 text-red-900 hover:text-amber-600 font-semibold transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Products
          </button>
        </div>
      </section>

      {/* Product Details */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Image */}
          <div className="space-y-4">
            <div className="relative aspect-square bg-gray-100 overflow-hidden border-2 border-gray-200">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.src = '/api/placeholder/800/800';
                }}
              />
              {product.inStock && (
                <div className="absolute top-4 left-4 bg-red-900 text-white text-sm font-bold px-4 py-2 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  IN STOCK
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Details */}
          <div className="space-y-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < product.rating ? 'fill-amber-500 text-amber-500' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-600">
                  ({product.reviewCount} Customer Review{product.reviewCount !== 1 ? 's' : ''})
                </span>
              </div>

              {/* Price */}
              <div className="text-5xl font-bold text-red-900 mb-6">
                {product.price}
              </div>

              {/* Product Info */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-gray-700">
                  <span className="font-semibold">Code:</span>
                  <span className="text-red-900">{product.code}</span>
                </div>
                <div className="text-gray-700">
                  <span className="font-semibold">Description:</span>{' '}
                  <span className="text-gray-700">{product.description}</span>
                </div>
                
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2 text-amber-400 mb-6">
                <CheckCircle className="w-5 h-5" />
                <span className="font-semibold">{product.stockQuantity} in stock</span>
              </div>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Quantity:</label>
                <div className="flex items-center border border-gray-300 w-fit">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 font-bold"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 text-center py-2 border-x border-gray-300"
                  />
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-8">
                <button className="flex-1 bg-amber-400 hover:bg-amber-500 text-white font-bold py-4 px-6 transition-all duration-300 flex items-center justify-center gap-2">
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart
                </button>
              </div>

              {/* Meta */}
              <div className="border-t pt-6 space-y-2 text-gray-600">
                <div>
                  <span className="font-semibold">Categories:</span> {product.category}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mt-16 border-t pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Description */}
            <div>
              <h2 className="text-2xl font-bold text-red-900 mb-4 border-b-2 border-amber-400 pb-2">
                Description
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {product.detailedDescription}
              </p>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Key Features:</h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-700">
                    <CheckCircle className="w-5 h-5 text-red-900 flex-shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications */}
            <div>
              <h2 className="text-2xl font-bold text-red-900 mb-4 border-b-2 border-amber-400 pb-2">
                Specifications
              </h2>
              <div className="space-y-3">
                {product.specifications.map((spec, index) => (
                  <div
                    key={index}
                    className="flex justify-between py-3 border-b border-gray-200"
                  >
                    <span className="font-semibold text-gray-700">{spec.label}:</span>
                    <span className="text-gray-600">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="bg-gradient-to-b from-amber-50 to-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-red-900 mb-8 text-center">
              Related Products
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct) => (
                <Link
                  key={relatedProduct.id}
                  to={`/products/${relatedProduct.id}`}
                  className="bg-white border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group"
                >
                  <div className="relative aspect-square bg-gray-200 overflow-hidden">
                    <img
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.currentTarget.src = '/api/placeholder/400/400';
                      }}
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="text-center font-bold text-gray-900 mb-3 uppercase text-sm">
                      {relatedProduct.name}
                    </h3>
                    <div className="text-center text-lg font-bold text-red-900 mb-3">
                      {relatedProduct.price}
                    </div>
                    <button className="block w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-2 text-center transition-all duration-300 uppercase text-sm">
                      VIEW MORE
                    </button>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      
    </div>
  );
}
