import { Link } from 'react-router-dom';
import { products } from '../data/productsData';
import { blogPosts } from '../data/blogData';

export default function Home() {
  const featuredProducts = products.slice(0, 4);
  const latestBlogs = blogPosts.slice(0, 3);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-red-900 to-amber-600 text-white py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-80">
          <div className="absolute inset-0" style={{
            backgroundImage: 'url(/hero.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-6xl font-bold mb-2">
              WELCOME TO
            </h1>
            <p className="text-amber-400 text-5xl font-bold mb-6 shadow-xl bg-red-900 inline-block px-6 py-4">
            AYUBOWAN GIFTS COLLECTION
            </p>
            <p className="text-2xl text-amber-100 mb-8">
              Discover authentic Sri Lankan handicrafts, premium teas, and cultural treasures
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Link
                to="/about"
                 className="inline-block w-fit border-2 border-red-900 text-red-900 hover:bg-amber-500 hover:text-white font-semibold py-2 px-6 transition-all duration-300"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </section>
{/* About Preview Section */}
      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-red-900 mb-6">
                Heritage & Excellence Since 1992
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4 text-lg">
                Ayubowan Gifts Collection has been the premier destination for authentic Sri Lankan products for over three decades. We pride ourselves on offering the finest handcrafted items, premium teas, and cultural treasures that showcase the rich heritage of Sri Lanka.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                Our commitment to quality, authenticity, and supporting local artisan communities sets us apart. Every product tells a story of tradition, craftsmanship, and the vibrant culture of Sri Lanka.
              </p>
              <Link
                to="/about"
                  className="inline-block w-fit border-2 border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white font-semibold py-2 px-6 transition-all duration-300"
                >
                  READ MORE
              </Link>
            </div>
            <div className="relative">
              <img
                  src="/ayubowan-logo.jpeg"
                  alt="Ayubowan Gifts Collection Logo"
                  className="w-full h-full object-contain rounded-lg"
                />
              
          </div>
          </div>
        </div>
      </section>
      

      {/* Featured Products */}
      <section className="py-2 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-900 mb-4">Featured Products</h2>
            <p className="text-xl text-gray-600">Explore our handpicked selection of premium Sri Lankan products</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative aspect-square bg-gray-200 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.src = '/api/placeholder/400/400';
                    }}
                  />
                  {product.inStock && (
                    <div className="absolute top-3 right-3 bg-red-900 text-white text-xs font-bold px-2 py-1">
                      IN STOCK
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="text-center font-bold text-gray-900 mb-3 uppercase text-sm">
                    {product.name}
                  </h3>
                  <Link
                    to={`/products/${product.id}`}
                    className="block w-full bg-red-900 hover:bg-red-800 text-white font-bold py-3 text-center transition-all duration-300 uppercase text-sm"
                  >
                    VIEW MORE
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-red-900 mb-4">Latest Stories</h2>
            <p className="text-xl text-gray-600">Discover stories about Sri Lankan heritage and craftsmanship</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {latestBlogs.map((post) => (
              <article
                key={post.id}
                className="bg-white border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-56 overflow-hidden bg-gray-200">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link
                    to={`/blog/${post.id}`}
                    className="inline-block border-2 border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white font-semibold py-2 px-6 transition-all duration-300"
                  >
                    READ MORE
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 bg-red-900 hover:bg-red-800 text-white font-bold py-3 px-8 transition-all duration-300 hover:scale-105"
            >
              View All Stories
            
            </Link>
          </div>
        </div>
      </section>

      
    </div>
  );
}
