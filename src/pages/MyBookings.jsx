import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import BookingModal from '../components/BookingModal';

const MyBookings = () => {
    const { cartItems, removeFromCart, clearCart } = useCart();
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="bg-white min-h-screen pt-12 pb-32 animate-in fade-in duration-1000">
            <div className="max-w-[70rem] mx-auto px-6 md:px-12 xl:px-24">
                <div className="mb-16 mt-16">
                    <h1 className="text-5xl md:text-6xl font-lora font-light text-textMain tracking-tighter mb-4">
                        Interest List
                    </h1>
                    <p className="font-inter text-textMain/60 tracking-wider font-light text-xl">
                        Review the pieces you've curated for booking.
                    </p>
                    <div className="w-16 h-[2px] bg-accentSag/40 mt-8"></div>
                </div>

                {cartItems.length === 0 ? (
                    <div className="py-24 text-center border-t border-b border-textMain/10">
                        <p className="text-xl font-lora text-textMain/60 font-light mb-8">Your list is currently empty.</p>
                        <Link to="/shop" className="uppercase tracking-[0.2em] text-sm text-textMain border-b border-textMain pb-1 hover:text-accentSag hover:border-accentSag transition-colors duration-500">
                            Explore Archive
                        </Link>
                    </div>
                ) : (
                    <div>
                        <div className="space-y-8 mb-16">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex flex-col md:flex-row gap-8 items-center border-b border-textMain/10 pb-8">
                                    <img src={item.image} alt={item.name} className="w-32 h-40 object-cover" />
                                    <div className="flex-1 text-center md:text-left">
                                        <h3 className="text-2xl font-lora text-textMain font-light mb-2">{item.name}</h3>
                                        <p className="text-textMain/60 font-inter font-light">₹{item.price.toLocaleString('en-IN')}</p>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-sm uppercase tracking-[0.1em] text-red-500/70 hover:text-red-500 transition-colors"
                                    >
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col md:flex-row justify-between items-center bg-background p-8 border border-textMain/5 gap-8">
                            <div className="text-center md:text-left">
                                <p className="text-sm uppercase tracking-[0.2em] text-textMain/50 mb-2">Total Estimated Value</p>
                                <p className="text-3xl font-lora text-textMain font-light">
                                    ₹{cartItems.reduce((total, item) => total + item.price, 0).toLocaleString('en-IN')}
                                </p>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
                                <button
                                    onClick={clearCart}
                                    className="bg-transparent border border-textMain text-textMain px-8 py-4 font-light hover:bg-textMain/5 transition-all duration-300 uppercase tracking-[0.2em] text-xs"
                                >
                                    Clear List
                                </button>
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="bg-textMain text-white px-8 py-4 font-light shadow-sm hover:shadow-xl hover:bg-black transition-all duration-500 uppercase tracking-[0.2em] text-xs"
                                >
                                    Book All Items
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <BookingModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    cartItems={cartItems}
                    isCartBooking={true}
                />
            </div>
        </div>
    );
};

export default MyBookings;
