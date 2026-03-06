import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { getProducts } from '../services/productService';

const Shop = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const queryCategory = searchParams.get('category');

    const [selectedCategory, setSelectedCategory] = useState(queryCategory || 'all');
    const [productsData, setProductsData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProducts = async () => {
            const data = await getProducts();
            setProductsData(data);
            setLoading(false);
        };
        fetchProducts();
    }, []);

    useEffect(() => {
        if (queryCategory) {
            setSelectedCategory(queryCategory);
        } else {
            setSelectedCategory('all');
        }
    }, [queryCategory]);

    const handleCategoryChange = (category) => {
        if (category === 'all') {
            setSearchParams({});
        } else {
            setSearchParams({ category });
        }
        setSelectedCategory(category);
    };

    const categories = ['all', 'rings', 'necklaces', 'earrings', 'bracelets'];

    const displayedProducts = selectedCategory === 'all'
        ? productsData
        : productsData.filter(product => product.category === selectedCategory);

    return (
        <div className="bg-white min-h-screen pt-12 pb-32 animate-in fade-in duration-1000">
            <div className="max-w-[90rem] mx-auto px-6 md:px-12 xl:px-24">
                {/* Massive Header */}
                <div className="mb-24 mt-16 max-w-3xl">
                    <h1 className="text-6xl md:text-8xl font-lora font-light text-textMain tracking-tighter mb-8 leading-[1.1]">
                        Objects of <br /> Permanence.
                    </h1>
                    <p className="font-inter text-textMain/60 tracking-wider font-light text-xl md:text-2xl leading-relaxed">
                        The complete archive. Explore our latest arrivals curated for an unhurried lifestyle.
                    </p>
                    <div className="w-16 h-[2px] bg-accentSag/40 mt-12 mb-16"></div>

                    {/* Categories Filter */}
                    <div className="flex flex-wrap gap-8 items-center">
                        <span className="text-xs uppercase tracking-[0.2em] font-medium text-textMain/50">Filter Options</span>
                        <div className="flex flex-wrap gap-8">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => handleCategoryChange(cat)}
                                    className={`text-sm uppercase tracking-[0.1em] transition-colors duration-500 pb-1 border-b ${selectedCategory === cat ? 'text-textMain border-textMain' : 'text-textMain/40 border-transparent hover:text-textMain/80 hover:border-textMain/30'}`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Massive 2-Column Editorial Grid */}
                {loading ? (
                    <div className="py-24 text-center">
                        <p className="text-2xl font-lora text-textMain/60 font-light animate-pulse">Curating pieces...</p>
                    </div>
                ) : displayedProducts.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-32">
                        {displayedProducts.map((product, index) => (
                            <div
                                key={product.id}
                                className={`${index % 2 !== 0 ? 'md:mt-48' : ''} animate-in fade-in slide-in-from-bottom-8 duration-700`} // Staggered layout for masonry vibe
                            >
                                <ProductCard product={product} />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="py-24 text-center">
                        <p className="text-2xl font-lora text-textMain/60 font-light">No pieces currently found in the {selectedCategory} archive.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Shop;
