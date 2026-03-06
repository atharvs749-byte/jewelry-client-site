import React from 'react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
    return (
        <Link to={`/shop/${product.id}`} className="group block w-full">
            <div className="flex flex-col w-full">
                {/* Very tall image container */}
                <div className="relative aspect-[3/4] md:aspect-[4/5] overflow-hidden bg-[#F3F2F0]">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-[1200ms] ease-[cubic-bezier(0.25,1,0.5,1)]"
                        loading="lazy"
                    />
                    {/* Subtle overlay on hover */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-700 pointer-events-none"></div>
                </div>

                {/* Extremely minimal text placement */}
                <div className="mt-8 flex justify-between items-start w-full group-hover:opacity-100 transition-opacity">
                    <div>
                        <h3 className="font-lora text-2xl text-textMain group-hover:text-accentSag transition-colors duration-500 mb-1">{product.name}</h3>
                        <span className="font-inter text-xs uppercase tracking-[0.2em] text-textMain/50">High Jewelry</span>
                    </div>
                    <p className="font-inter text-lg text-textMain font-light tracking-wide">₹{product.price.toLocaleString('en-IN')}</p>
                </div>
            </div>
        </Link>
    );
};

export default ProductCard;
