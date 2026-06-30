import React from 'react';

const MainFrame = () => {
  return (
    <div>
      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 bg-gradient-to-br from-orange-50 via-white to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="inline-flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-lg mb-6">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-sm font-semibold text-gray-700">250+ Active Listings</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
                Find Your Dream
                <span className="text-orange-500"> Property</span>
              </h1>
              
              <p className="text-lg text-gray-600 mb-8">
                Discover thousands of verified properties with our advanced search platform. 
                Find your perfect home or investment property today.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-orange-500 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:bg-orange-600">
                  Start Searching →
                </button>
                <button className="border-2 border-orange-500 text-orange-500 px-8 py-3 rounded-full font-semibold hover:bg-orange-500 hover:text-white">
                  List Property
                </button>
              </div>
              
              {/* Stats */}
              <div className="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-gray-200">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">10K+</div>
                  <div className="text-sm text-gray-600">Properties</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">500+</div>
                  <div className="text-sm text-gray-600">Happy Clients</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-500">98%</div>
                  <div className="text-sm text-gray-600">Satisfaction</div>
                </div>
              </div>
            </div>
            
            {/* Right Image */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600"
                  alt="Modern House"
                  className="w-full h-auto"
                />
              </div>
              
              {/* Floating Cards */}
              <div className="absolute -top-10 -right-10 bg-white rounded-xl shadow-xl p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl">
                    🏠
                  </div>
                  <div>
                    <div className="font-semibold">Luxury Villa</div>
                    <div className="text-orange-500 font-bold">$2,500/mo</div>
                  </div>
                </div>
              </div>
              
              <div className="absolute -bottom-10 -left-10 bg-white rounded-xl shadow-xl p-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-2xl">
                    🔑
                  </div>
                  <div>
                    <div className="font-semibold">New Listing</div>
                    <div className="text-gray-500 text-sm">Just Added</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="relative z-20 -mt-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
            <div className="grid md:grid-cols-4 gap-4">
              <input
                type="text"
                placeholder="📍 Location"
                className="px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500"
              />
              <select className="px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500">
                <option>🏠 Property Type</option>
                <option>Apartment</option>
                <option>House</option>
                <option>Villa</option>
              </select>
              <select className="px-4 py-4 border border-gray-200 rounded-xl focus:outline-none focus:border-orange-500">
                <option>💰 Price Range</option>
                <option>$0 - $1,000</option>
                <option>$1,000 - $2,500</option>
                <option>$2,500 - $5,000</option>
              </select>
              <button className="bg-orange-500 text-white py-4 rounded-xl font-semibold hover:bg-orange-600">
                🔍 Search
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Properties Section */}
      <section id="properties" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Featured <span className="text-orange-500">Properties</span>
            </h2>
            <p className="text-xl text-gray-600">Discover our hand-picked properties for you</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
                <div className="h-64 bg-gradient-to-br from-orange-400 to-orange-600"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">Modern Luxury Apartment</h3>
                  <p className="text-gray-500 mb-3">📍 Downtown, New York</p>
                  <div className="text-2xl font-bold text-orange-500 mb-4">$2,500/mo</div>
                  <div className="flex justify-between pt-4 border-t">
                    <span className="text-sm">3 Beds</span>
                    <span className="text-sm">2 Baths</span>
                    <span className="text-sm">1500 sqft</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">T</span>
                </div>
                <h3 className="text-2xl font-bold">TheTolet</h3>
              </div>
              <p className="text-gray-400">Find your dream property with TheTolet.</p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#home" className="hover:text-orange-500">Home</a></li>
                <li><a href="#properties" className="hover:text-orange-500">Properties</a></li>
                <li><a href="#contact" className="hover:text-orange-500">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-gray-400">
                <li>info@thetolet.com</li>
                <li>+1 (555) 123-4567</li>
                <li>123 Main Street, NY</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <a href="#" className="text-gray-400 hover:text-orange-500">Facebook</a>
                <a href="#" className="text-gray-400 hover:text-orange-500">Twitter</a>
                <a href="#" className="text-gray-400 hover:text-orange-500">Instagram</a>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 TheTolet. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainFrame;