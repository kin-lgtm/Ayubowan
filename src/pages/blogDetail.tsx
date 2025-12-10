import { useParams, Link, useNavigate } from 'react-router-dom';
import { Calendar, Clock, Tag, ArrowLeft, Share2 } from 'lucide-react';
import { blogPosts } from '../data/blogData';

export default function BlogDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const post = blogPosts.find(p => p.id === id);

  if (!post) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Blog Post Not Found</h1>
          <Link to="/blog" className="text-red-900 hover:text-amber-600 font-semibold">
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  // Get related posts (other posts excluding current one)
  const relatedPosts = blogPosts.filter(p => p.id !== id).slice(0, 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-900 to-red-800 text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate('/blog')}
            className="inline-flex items-center gap-2 text-amber-100 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </button>
          
          
          
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {post.title}
          </h1>

          <div className="flex flex-wrap items-center gap-6 text-amber-100">
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5" />
              <span>{post.readTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <Tag className="w-5 h-5" />
              <span>By {post.author}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Featured Image */}
        <div className="relative h-96  overflow-hidden mb-12 shadow-2xl border-2 border-amber-400">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div 
          className="prose prose-lg max-w-none
            prose-headings:text-red-900 prose-headings:font-bold
            prose-h2:text-3xl prose-h2:mt-12 prose-h2:mb-4 prose-h2:border-b-2 prose-h2:border-amber-400 prose-h2:pb-2
            prose-p:text-gray-700 prose-p:leading-relaxed prose-p:mb-6
            prose-a:text-red-900 prose-a:font-semibold hover:prose-a:text-amber-600
            prose-strong:text-red-900
            prose-ul:text-gray-700
            prose-li:mb-2"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
        

        {/* Author Box */}
        {/* <div className="mt-12 p-8 bg-gradient-to-r from-red-50 to-amber-50 rounded-2xl border-2 border-amber-300">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-900 to-red-800 flex items-center justify-center text-white text-2xl font-bold">
              {post.author.charAt(0)}
            </div>
            <div>
              <h3 className="text-xl font-bold text-red-900">{post.author}</h3>
              <p className="text-gray-600">Contributing Writer</p>
            </div>
          </div>
        </div> */}
        {/* Share Buttons */}
        <div className="flex items-center gap-4 mt-8 mb-8 pb-8 border-b-2 border-amber-200">
          <span className="font-semibold text-gray-700">Share this article:</span>
          <button className="p-2 rounded-full bg-red-900 text-white hover:bg-amber-500 hover:text-red-900 transition-all">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </article>
      

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="bg-gradient-to-b from-amber-50 to-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-red-900 mb-8 text-center">
              Related Articles
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.id}`}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-amber-400"
                >
                  <div className="relative h-48 overflow-hidden bg-gray-200">
                    <img
                      src={relatedPost.image}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-amber-600 text-sm font-semibold mb-2">
                      {relatedPost.category}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 hover:text-red-900 transition-colors">
                      {relatedPost.title}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2">
                      {relatedPost.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-red-900 to-red-800 text-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Explore More Stories</h2>
          <p className="text-xl text-amber-100 mb-8">
            Discover more about Sri Lankan heritage and craftsmanship
          </p>
          <Link
            to="/blog"
            className="inline-block bg-amber-500 hover:bg-amber-400 text-red-900 font-bold py-3 px-8 rounded-full transition-all duration-300 hover:scale-105 shadow-lg"
          >
            View All Articles
          </Link>
        </div>
      </section>
    </div>
  );
}
