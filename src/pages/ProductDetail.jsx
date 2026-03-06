import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getProductById } from '../services/productService';
import BookingModal from '../components/BookingModal';
import { useCart } from '../context/CartContext';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchProduct = async () => {
            const data = await getProductById(id);
            setProduct(data);
            setLoading(false);
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        if (!product) return;
        addToCart(product);
        // Maybe a toast would be nice, but simple alert for now
        alert('Added to Interest List');
    };

    if (loading) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-white">
                <p className="text-2xl font-lora text-textMain/60 font-light animate-pulse">Retrieving piece...</p>
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-white">
                <h2 className="text-3xl font-lora mb-6 text-textMain font-light">Piece not found in archive.</h2>
                <Link to="/shop" className="text-accentSag border-b border-accentSag pb-1 tracking-widest uppercase text-sm">Return to Collection</Link>
            </div>
        );
    }

    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-[90rem] mx-auto px-6 md:px-12 xl:px-24 py-12 animate-in fade-in zoom-in-95 duration-1000">
                <Link to="/shop" className="inline-flex items-center text-textMain/50 hover:text-textMain mb-16 transition-colors duration-500 group">
                    <ArrowLeft size={16} className="mr-3 transform group-hover:-translate-x-2 transition-transform duration-500" />
                    <span className="text-xs uppercase tracking-[0.2em]">Back to Archive</span>
                </Link>

                {/* 60/40 Split Layout for massive image dominance */}
                <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-16 lg:gap-32 items-stretch">

                    {/* Image Section - Huge Edge */}
                    <div className="relative aspect-[3/4] md:aspect-[4/5] bg-background group cursor-crosshair overflow-hidden w-full">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="absolute inset-0 w-full h-full object-cover transform scale-100 group-hover:scale-125 transition-transform duration-[1500ms] ease-out object-center"
                        />
                    </div>

                    {/* Details Section - Sticky Context */}
                    <div className="flex flex-col justify-center py-12 lg:sticky lg:top-32 lg:h-max">
                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-lora text-textMain mb-6 font-light leading-tight tracking-tighter">
                            {product.name}
                        </h1>
                        <p className="text-3xl font-inter text-textMain/80 mb-12 font-light tracking-wide">
                            ₹{product.price.toLocaleString('en-IN')}
                        </p>

                        <div className="w-24 h-[1px] bg-textMain/20 mb-12"></div>

                        <div className="prose prose-lg prose-textMain/70 font-inter font-light leading-relaxed mb-16 max-w-none">
                            <p>{product.description}</p>
                            <br />
                            <p className="text-sm uppercase tracking-[0.1em] text-textMain/50">
                                Sustainably sourced. Hand-finished in our atelier. <br />
                                Delivery expected within 3-5 business days.
                            </p>
                            {product.material && <p className="text-sm uppercase tracking-[0.1em] text-textMain/50 mt-2">Material: {product.material}</p>}
                            {product.stock_status && <p className="text-sm uppercase tracking-[0.1em] text-textMain/50">Status: {product.stock_status}</p>}
                        </div>

                        <div className="flex flex-col gap-4">
                            <button
                                onClick={() => setIsModalOpen(true)}
                                className="bg-textMain text-white px-10 py-6 font-light shadow-sm hover:shadow-2xl hover:bg-black transition-all duration-700 w-full uppercase tracking-[0.2em] text-sm overflow-hidden relative group"
                            >
                                <span className="relative z-10 flex items-center justify-center gap-3">
                                    Book Now
                                </span>
                            </button>
                            <button
                                onClick={handleAddToCart}
                                className="bg-transparent border border-textMain text-textMain px-10 py-4 font-light hover:bg-textMain hover:text-white transition-all duration-700 w-full uppercase tracking-[0.2em] text-sm"
                            >
                                Add to Interest List
                            </button>
                        </div>
                        <p className="text-center text-xs mt-6 text-textMain/40 uppercase tracking-[0.1em]">Secure your piece today.</p>
                    </div>
                </div>

                <BookingModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    product={product}
                    isCartBooking={false}
                />
            </div>
        </div>
    );
};

export default ProductDetail;
