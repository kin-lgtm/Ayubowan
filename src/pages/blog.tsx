import { Link } from 'react-router-dom';
import { blogPosts } from '../data/blogData';

export default function Blog() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-900 to-red-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-4">Our Blog</h1>
            <p className="text-xl text-amber-100 max-w-2xl mx-auto">
              Discover stories about Sri Lankan heritage, craftsmanship, and cultural treasures
            </p>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-none shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col">
                {/* Title */}
                <h2 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                  {post.title}
                </h2>

                {/* Excerpt */}
                <p className="text-gray-600 text-sm mb-6 line-clamp-3 flex-grow">
                  {post.excerpt}
                </p>

                {/* Read More Button */}
                <Link
                  to={`/blog/${post.id}`}
                  className="inline-block w-fit border-2 border-amber-500 text-amber-600 hover:bg-amber-500 hover:text-white font-semibold py-2 px-6 transition-all duration-300"
                >
                  READ MORE
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
