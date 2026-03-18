import React from 'react';
import { ShieldCheck, Truck, Clock, Heart, Users, Star } from 'lucide-react';

const About = () => {
  return (
    <div className="animate-fade-in bg-gray-50 pb-16">
      {/* Header */}
      <section className="bg-primary text-white py-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20px 20px, white 2px, transparent 0)", backgroundSize: "40px 40px" }}></div>
        <div className="container relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About VibeCommerce</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Redefining your online shopping experience with premium selections and unparalleled personal service.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-primary font-bold tracking-wider uppercase mb-2 block">Our Story</span>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Born from a Desire for Better Quality</h2>
            <p className="text-gray-600 mb-4 leading-relaxed">
              Founded in 2023, VibeCommerce started with a simple observation: modern consumers are overwhelmed by endless choices of mediocre products. We decided to create a curated e-commerce experience featuring only the best items across tech, fashion, and lifestyle.
            </p>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Unlike traditional platforms, we believe in a human-first approach to sales. That's why we handle all our orders directly through WhatsApp and phone calls, ensuring every customer gets personalized attention and all their questions answered before making a commitment.
            </p>
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
                <div className="bg-blue-50 p-3 rounded-lg text-primary"><Users size={24} /></div>
                <div>
                  <h4 className="font-bold text-xl text-gray-900">10k+</h4>
                  <p className="text-sm text-gray-500">Happy Clients</p>
                </div>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center gap-3">
                <div className="bg-blue-50 p-3 rounded-lg text-primary"><Star size={24} /></div>
                <div>
                  <h4 className="font-bold text-xl text-gray-900">4.9/5</h4>
                  <p className="text-sm text-gray-500">Average Rating</p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute inset-0 bg-blue-200 rounded-3xl transform translate-x-4 translate-y-4"></div>
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800&h=600" 
              alt="Team collaboration" 
              className="relative rounded-3xl shadow-xl w-full h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white py-16">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose Us</h2>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Our core values govern every decision we make, from the products we source to how we interact with our customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-8 rounded-2xl bg-gray-50 text-center hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <ShieldCheck size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Premium Quality</h3>
              <p className="text-gray-500">We personally inspect and test every product before adding it to our curated catalog.</p>
            </div>
            
            <div className="p-8 rounded-2xl bg-gray-50 text-center hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <Heart size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Personalized Service</h3>
              <p className="text-gray-500">Order via WhatsApp guarantees you speak to a real human who cares about your needs.</p>
            </div>
            
            <div className="p-8 rounded-2xl bg-gray-50 text-center hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <Truck size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Fast Fulfillment</h3>
              <p className="text-gray-500">Once your order is confirmed, we dispatch within 24 hours through premium couriers.</p>
            </div>
            
            <div className="p-8 rounded-2xl bg-gray-50 text-center hover:shadow-lg transition duration-300 transform hover:-translate-y-1">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6 text-primary">
                <Clock size={32} />
              </div>
              <h3 className="font-bold text-xl mb-3 text-gray-900">Flexible Returns</h3>
              <p className="text-gray-500">Not satisfied? Contact us directly. We process returns quickly with no complicated forms.</p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
