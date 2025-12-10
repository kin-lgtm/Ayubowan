

export default function About() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section with Logo and Title */}
      <section className="bg-gradient-to-r from-red-900 to-red-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-5xl font-bold mb-6">About Ayubowan Gifts Collection</h1>
            <p className="text-xl text-amber-100 max-w-2xl mx-auto">
              Discover authentic Sri Lankan products - from premium teas to traditional handicrafts
            </p>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Column - Logo */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-white border-2 border-gray-200 p-8 text-center">
                <img 
                  src="/ayubowan-logo.jpeg" 
                  alt="Ayubowan Gifts Collection Logo" 
                  className="w-full max-w-xs mx-auto mb-4"
                />
                <p className="text-sm text-gray-600 italic">
                  We make heritage affordable and pure
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Introduction */}
            <div>
              <h2 className="text-3xl font-bold text-red-900 mb-4 border-b-2 border-amber-400 pb-2">
                About Ayubowan Gifts Collection
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Ayubowan Gifts Collection was established in 1992 with the most authentic destination offered by the market. Over the years, 
                we have expanded our product range, SALA is one of the leading IT products for the entire nation and shops in Sri Lanka with 
                superb showrooms.
              </p>
            </div>
            <div className="bg-gradient-to-r from-red-50 to-amber-50 p-8 border-2 border-amber-300 mt-8">
              <p className="text-gray-700 leading-relaxed text-lg italic">
                "The customer is the King." This is the main ingredient in fulfilling their needs and serving them with an attitude of 
                excellence. We are committed to providing the best quality products and services to our valued customers across the globe.
              </p>
            </div>

            {/* What Made Us Outstanding */}
            <div>
              <h2 className="text-3xl font-bold text-red-900 mb-4 border-b-2 border-amber-400 pb-2">
                What made Ayubowan become the most outstanding among so many others in the same business?
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Throughout the years, Ayubowan has been introducing innovative products on the art of Lankan market. Apart from the 
                uniqueness of these items, Ayubowan made sure that the products introduced were always affordable to their users. 
                Today, the E-Commerce segment has become more popular than before. By utilizing this opportunity, Ayubowan has built a 
                reputable name for itself by establishing an exclusive payment gateway to buy them directly and send them worldwide to their 
                loved ones.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Ayubowan generated IT store products with Sri duce brands, Telecommunication Operators in the country seeking IST 
                Service providers including Aircel SL and Lycamobile IST Sri Lanka Service Pov ISL agent from ISL while delivering best of 
                their printed logotypes as well as Sri Lanka with holidays, Tamil and English characters.
              </p>
            </div>

            {/* Today's Operations */}
            <div>
              <h2 className="text-3xl font-bold text-red-900 mb-4 border-b-2 border-amber-400 pb-2">
                Today's Ayubowan Gifts Collection
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Today, Ayubowan is the proud builder of a strong customer base comprising of Government Ministries, Banks, Mercantile 
                Corporations and private individuals. In 2015 July, Ayubowan was also shortlisted as "Retail Chain of the Year 2014/2015" for the 
                "Retail Excellence Awards 2015" organized by the Sri Lanka Institute of Marketing.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Ayubowan is dedicated to provide excellent and competitive products to their customers island-wide. They have a wide 
                range of products under the brand name of Emates such as, overlocks, UPS, auto rice cookers and various kitchen-related 
                products, phones and Auto. Industry, Ayubowan is one of the leading manufacturers of various keyboards and mouse 
                items such as standard and mini style items.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Ayubowan is also known for the exclusive payment gateway which enables the customers to freely buy products with secure 
                Navigation in the consumer market. The unique product is branded as "Ayubowan ProNet" with attractive design and 
                advanced features for the Broadband Internet Market.
              </p>
            </div>
            

            {/* Products and Services */}
            {/* <div>
              <h2 className="text-3xl font-bold text-red-900 mb-4 border-b-2 border-amber-400 pb-2">
                Our Products & Services
              </h2>
              <p className="text-gray-700 leading-relaxed mb-4">
                Under the Roof of Ayubowan, we have multiple divisions of our Sales that cover the ISP Brand Tracking and Navigation 
                Systems including leading Corporate services.
              </p>
              <p className="text-gray-700 leading-relaxed">
                With the client lists that include the Government of Sri Lanka, both private and government organizations, corporate, 
                professionals providing quality and effective solutions, Ayubowan is one of the leading distributors online portal in Sri 
                Lanka, which allows customers to purchase their electronic devices and get delivered to home.
              </p>
            </div> */}
          </div>
        </div>
      </section>

      {/* Image Gallery Section */}
      <section className="bg-gradient-to-b from-amber-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-red-900 mb-8 text-center">
            Our Journey in Pictures
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {/* Placeholder for gallery images */}
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div key={i} className="aspect-square bg-gray-200 border-2 border-amber-400 overflow-hidden hover:border-red-900 transition-colors">
                <img 
                  src={`/gallery-${i}.JPG`} 
                  alt={`Gallery ${i}`} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.classList.add('flex', 'items-center', 'justify-center');
                    e.currentTarget.parentElement!.innerHTML = '<span class="text-gray-400 text-sm">Gallery Image</span>';
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
