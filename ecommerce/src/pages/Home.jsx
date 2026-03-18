import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Truck, ShieldCheck, Clock, PhoneCall } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/products/ProductCard';

const Home = () => {
  const { products, categories } = useAppContext();
  
  // Featured products (e.g. products with discount or high price)
  const featuredProducts = products.slice(0, 4);

  // Example Category Images
  const categoryImages = {
    "Accessories": "https://images.unsplash.com/photo-1577900236592-2603417de29f?auto=format&fit=crop&q=80&w=400&h=400",
    "Dresses": "https://images.unsplash.com/photo-1583391733958-69aa28ba89a4?auto=format&fit=crop&q=80&w=400&h=400",
    "Tech Gadgets": "https://images.unsplash.com/photo-1546435770-a3e426fa99f5?auto=format&fit=crop&q=80&w=400&h=400",
    "Watches": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=400&h=400"
  };

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="bg-blue-50 py-16 relative overflow-hidden" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center' }}>
        <div className="container relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="animate-slide-in-right">
              <span className="text-primary font-bold tracking-wider uppercase mb-4 block">
                Elevate Your Lifestyle
              </span>
              <h1 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight mb-6">
                Discover Premium <br/>
                <span className="text-primary">Modern Essentials</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 max-w-lg">
                Curated collections of high-quality tech, elegant fashion, and stylish accessories to upgrade your daily life.
              </p>
              <div className="flex gap-4">
                <Link to="/products" className="btn btn-primary btn-scale px-8 py-4 text-lg">
                  Shop Now <ArrowRight size={20} />
                </Link>
                <Link to="/about" className="btn btn-secondary btn-scale px-8 py-4 text-lg">
                  Learn More
                </Link>
              </div>
              
              <div className="mt-8 flex items-center gap-4 text-sm font-medium text-gray-600">
                <div className="flex items-center gap-2">
                  <Star className="text-yellow-400 fill-yellow-400" size={16} />
                  <span>4.9/5 Average Rating</span>
                </div>
                <span>|</span>
                <span>Over 10k Happy Customers</span>
              </div>
            </div>
            
            <div className="hidden md:block relative animate-fade-in delay-200">
              <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl transform scale-150"></div>
              <img 
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800&h=800" 
                alt="Modern Lifestyle" 
                className="relative z-10 w-full rounded-2xl shadow-2xl transform hover:-translate-y-2 transition duration-500"
              />
              
              {/* Floating Element */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl z-20 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-full">
                    <ShieldCheck className="text-green-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900">Secure Delivery</h4>
                    <p className="text-sm text-gray-500">100% Guaranteed</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-12 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center max-w-4xl mx-auto">
            <div className="p-6 rounded-2xl bg-gray-50 hover-glow transition-all">
              <Truck size={40} className="mx-auto text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">Fast Nationwide Delivery</h3>
              <p className="text-gray-500">Quick dispatch and delivery right to your doorstep.</p>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 hover-glow transition-all">
              <PhoneCall size={40} className="mx-auto text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">24/7 Expert Support</h3>
              <p className="text-gray-500">Call us anytime for assistance with your orders.</p>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 hover-glow transition-all">
              <Clock size={40} className="mx-auto text-primary mb-4" />
              <h3 className="font-bold text-lg mb-2">Easy WhatsApp Returns</h3>
              <p className="text-gray-500">Hassle-free returns coordinated directly via WhatsApp.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-16 bg-gray-50">
        <div className="container">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-primary font-bold tracking-wider uppercase mb-2 block">Categories</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Shop by Category</h2>
            </div>
            <Link to="/products" className="text-primary font-medium hover:underline flex items-center gap-1">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {categories.map((category, index) => (
              <Link 
                to={`/products?category=${encodeURIComponent(category)}`} 
                key={category}
                className="group relative rounded-2xl overflow-hidden aspect-square flex items-end p-6 bg-gray-200 hover-lift"
              >
                <img 
                  src={categoryImages[category] || categoryImages["Accessories"]} 
                  alt={category} 
                  className="absolute inset-x-0 bottom-0 top-0 w-full h-full object-cover group-hover:scale-110 transition duration-700" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 to-transparent"></div>
                <div className="relative z-10 w-full">
                  <h3 className="text-white font-bold text-xl md:text-2xl mb-1">{category}</h3>
                  <span className="text-white/80 text-sm flex items-center gap-1 group-hover:translate-x-2 transition duration-300">
                    Explore <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Trending Now</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Our most popular products chosen by customers just like you. Discover items that will make a difference in your lifestyle.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
               <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-20 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=2000&h=1000')] opacity-10 bg-cover bg-center"></div>
        <div className="container relative z-10 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Upgrade Your Style?</h2>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
            Browse our full catalog and connect with our team directly via WhatsApp or Phone to place your order with personalized assistance.
          </p>
          <Link to="/products" className="btn bg-white text-primary hover:bg-blue-50 btn-scale px-10 py-5 text-lg font-bold">
            Explore All Products
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
