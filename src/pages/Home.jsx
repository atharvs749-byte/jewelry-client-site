import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';

const Home = () => {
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

    return (
        <div className="flex flex-col w-full mt-[-6rem]">
            {/* Massive Hero Section */}
            <section className="relative w-full h-[100vh]">
                <img
                    src="/images/hero_grand.webp"
                    alt="Quiet Luxury Editorial"
                    className="w-full h-full object-cover"
                />
                {/* Subtle overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 z-10" />

                {/* Floating Asymmetric Text */}
                <div className="absolute bottom-16 left-6 md:left-24 z-20 max-w-2xl px-4 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
                    <h1 className="text-6xl md:text-8xl lg:text-[9rem] text-white font-lora font-light mb-4 leading-[0.9] drop-shadow-lg tracking-tighter">
                        Ethereal <br /> Spaces.
                    </h1>
                    <p className="text-white/90 font-inter font-light text-lg md:text-2xl mt-6 tracking-wide drop-shadow max-w-md mix-blend-screen">
                        The art of quiet luxury. Discerning details for the minimalist gaze.
                    </p>
                    <div className="mt-12">
                        <Link
                            to="/shop"
                            className="group relative inline-flex items-center justify-center px-10 py-5 bg-white text-textMain transition-all duration-700 overflow-hidden hover:bg-transparent hover:text-white border border-transparent hover:border-white shadow-2xl"
                        >
                            <div className="absolute inset-0 bg-white group-hover:bg-transparent transition-colors duration-700"></div>
                            <span className="relative z-10 font-medium tracking-[0.2em] text-sm uppercase">Discover</span>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Editorial Split Section */}
            <section className="py-32 bg-background px-6 md:px-12 xl:px-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
                    <div className="order-2 lg:order-1 relative h-[60vh] lg:h-[80vh] w-full overflow-hidden group">
                        <img
                            src="/images/editorial_1.webp"
                            alt="Editorial detailed shot"
                            className="w-full h-full object-cover transform scale-100 transition-transform duration-[1500ms] group-hover:scale-105"
                        />
                    </div>
                    <div className="order-1 lg:order-2 space-y-10 animate-in fade-in duration-1000">
                        <h2 className="text-5xl lg:text-7xl font-lora font-light text-textMain tracking-tight leading-tight">
                            Crafting <br /> Silence.
                        </h2>
                        <div className="w-16 h-[2px] bg-accentGold"></div>
                        <p className="font-inter text-textMain/70 text-lg lg:text-xl font-light leading-relaxed max-w-lg">
                            We focus on the spaces between. The negative space. The moment before a breath. Our jewelry doesn't announce itself; it simply exists in a state of eternal elegance.
                        </p>
                        <Link to="/about" className="inline-block mt-8 uppercase tracking-widest text-sm text-textMain border-b border-textMain pb-1 hover:text-accentSag hover:border-accentSag transition-colors duration-500">
                            Read Our Heritage
                        </Link>
                    </div>
                </div>
            </section>

            {/* Another Editorial Split (Reversed) */}
            <section className="py-24 bg-white px-6 md:px-12 xl:px-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-center">
                    <div className="space-y-10 lg:pl-12 xl:pl-24">
                        <h2 className="text-4xl lg:text-6xl font-lora font-light text-textMain tracking-tight">
                            Materials Of <br /> Note.
                        </h2>
                        <div className="w-16 h-[2px] bg-accentGold"></div>
                        <p className="font-inter text-textMain/70 text-lg font-light leading-relaxed max-w-lg">
                            Sourced directly from the earth, polished to an organic sheen. Travertine, 18k solid gold, and freshwater pearls coalesce into objects of monumental scale but delicate touch.
                        </p>
                    </div>
                    <div className="relative h-[50vh] lg:h-[70vh] w-full overflow-hidden group">
                        <img
                            src="/images/editorial_2.webp"
                            alt="Travertine and Gold"
                            className="w-full h-full object-cover transform scale-100 transition-transform duration-[1500ms] group-hover:scale-105"
                        />
                    </div>
                </div>
            </section>

            {/* Featured Collection Highlight */}
            <section className="py-40 bg-background px-6 md:px-12 xl:px-24">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
                    <h2 className="text-5xl lg:text-7xl font-lora font-light text-textMain leading-none tracking-tight">
                        Curated <span className="italic block mt-4 bg-clip-text text-transparent bg-gradient-to-r from-accentGold to-accentSag">Selection</span>
                    </h2>
                    <Link to="/shop" className="uppercase tracking-[0.2em] text-sm text-textMain/80 hover:text-textMain border-b border-transparent hover:border-textMain pb-1 transition-all">
                        View Complete Archive
                    </Link>
                </div>

                {/* Just show first two items Massive */}
                {loading ? (
                    <div className="py-24 text-center">
                        <p className="text-2xl font-lora text-textMain/60 font-light animate-pulse">Curating pieces...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
                        {productsData.slice(0, 2).map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;
