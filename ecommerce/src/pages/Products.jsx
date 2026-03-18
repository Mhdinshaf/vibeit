import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, X, Zap } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import ProductCard from '../components/products/ProductCard';

const Products = () => {
  const { products, categories, addToCart } = useAppContext();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const categoryQuery = searchParams.get('category') || 'All';
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(categoryQuery);
  const [selectedProduct, setSelectedProduct] = useState(null); // For Smart Recommendations

  // Sync state if URL changes
  useEffect(() => {
    setActiveCategory(searchParams.get('category') || 'All');
  }, [searchParams]);

  // Handle Category Change
  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  // Instant Filtering
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchCategory = activeCategory === 'All' || product.category === activeCategory;
      const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [products, activeCategory, searchQuery]);

  // Smart Recommendations Engine
  const getRecommendations = (sourceProduct) => {
    // Return up to 3 products from the same category, excluding the source product
    const related = products.filter(p => p.category === sourceProduct.category && p.id !== sourceProduct.id);
    // If not enough, fill with other random products
    if (related.length < 3) {
      const others = products.filter(p => p.category !== sourceProduct.category && p.id !== sourceProduct.id);
      return [...related, ...others].slice(0, 3);
    }
    return related.slice(0, 3);
  };

  return (
    <div className="bg-gray-50 min-h-screen py-10 animate-fade-in">
      <div className="container">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-10">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Our Collection</h1>
            <p className="text-gray-500">Discover premium items across all categories.</p>
          </div>
          
          <div className="relative w-full md:w-96">
            <input 
              type="text" 
              placeholder="Search products by name..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-full py-3 px-5 pl-12 shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition"
            />
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-700"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Categories Filter */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
          <div className="flex items-center gap-2 text-gray-500 font-medium mr-2">
            <Filter size={18} /> Filters:
          </div>
          <button 
            onClick={() => handleCategoryChange('All')}
            className={`px-5 py-2 rounded-full font-medium transition ${activeCategory === 'All' ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-600 hover:bg-blue-50 border border-gray-200'}`}
          >
            All Items
          </button>
          {categories.map(cat => (
            <button 
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-5 py-2 rounded-full font-medium transition ${activeCategory === cat ? 'bg-primary text-white shadow-md' : 'bg-white text-gray-600 hover:bg-blue-50 border border-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-gray-100 shadow-sm">
            <Search size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
            <button 
              onClick={() => {setSearchQuery(''); handleCategoryChange('All');}}
              className="btn btn-primary mt-6"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <div key={product.id} onClick={() => setSelectedProduct(product)} className="cursor-pointer">
                {/* Clicking anywhere on the card container opens the quick view to trigger the smart feature */}
                <div className="pointer-events-none">
                  {/* We make inner items pointer-events-auto if needed, but since we want the whole card to open modal on click (except for buttons inside), we manage it via event bubbling. 
                      However for simplicity, clicking on the card opens Smart View. 
                      Let's wrap the ProductCard in a div and capture clicks. */}
                </div>
                {/* We need to pass a wrapping div to capture click, but prevent default if user clicks a button inside ProductCard */}
                <div onClickCapture={(e) => {
                  if (e.target.tagName.toLowerCase() === 'button' || e.target.closest('button')) {
                    e.stopPropagation(); // Avoid opening modal if clicking Add to cart / whatsapp
                  }
                }}>
                  <ProductCard product={product} />
                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Smart Feature Quick View Modal */}
      {selectedProduct && (
        <div className="modal-overlay" style={{ alignItems: 'center', justifyContent: 'center', p: '1rem' }}>
          <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto animate-slide-up shadow-2xl">
            {/* Header */}
            <div className="p-4 flex justify-end absolute right-0 top-0 z-10 w-full">
              <button 
                className="bg-white/80 backdrop-blur-sm p-2 rounded-full text-gray-800 hover:bg-gray-100 shadow-sm transition"
                onClick={() => setSelectedProduct(null)}
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col md:flex-row">
              {/* Product Info */}
              <div className="md:w-1/2 bg-gray-50">
                <img src={selectedProduct.image} alt={selectedProduct.name} className="w-full h-[400px] object-cover" />
              </div>
              <div className="md:w-1/2 p-8 flex flex-col justify-center">
                <span className="text-primary font-medium tracking-wide mb-2 block">{selectedProduct.category}</span>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedProduct.name}</h2>
                <div className="text-3xl font-black text-gray-900 mb-6">
                  ${selectedProduct.price.toFixed(2)}
                </div>
                
                <button 
                  className="btn btn-primary w-full py-4 text-lg mb-4"
                  onClick={() => { 
                    addToCart(selectedProduct);
                    setSelectedProduct(null); // Return to list after add
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>

            {/* Smart Suggestions */}
            <div className="p-8 border-t border-gray-100 bg-blue-50/50">
              <div className="flex items-center gap-2 mb-6">
                <Zap className="text-yellow-500 fill-yellow-500" size={24} />
                <h3 className="text-xl font-bold text-gray-900">What else are you looking for?</h3>
              </div>
              <p className="text-gray-600 mb-6">Customers who viewed this item also loved these products:</p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {getRecommendations(selectedProduct).map(rec => (
                   <div key={rec.id} className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition cursor-pointer" onClick={() => setSelectedProduct(rec)}>
                     <img src={rec.image} alt={rec.name} className="w-full h-32 object-cover rounded-lg mb-3" />
                     <h4 className="font-semibold text-gray-800 line-clamp-1 mb-1">{rec.name}</h4>
                     <p className="text-primary font-bold">${rec.price.toFixed(2)}</p>
                   </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Products;
