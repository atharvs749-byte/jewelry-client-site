import React, { useState } from 'react';
import { supabase } from '../supabaseClient';

const BookingModal = ({ isOpen, onClose, product, cartItems, isCartBooking = false }) => {
    const [formData, setFormData] = useState({
        name: '',
        whatsapp: '',
        location: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    if (!isOpen) return null;

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleWhatsAppBooking = () => {
        let message = '';
        if (isCartBooking) {
            const itemsList = cartItems.map(item => `${item.name} (${item.id})`).join(', ');
            message = `Hi, I want to book the following items: ${itemsList}.`;
        } else {
            message = `Hi, I want to book the ${product?.name} - ${product?.id}.`;
        }

        // Using a placeholder number. Replace with the actual business WhatsApp number.
        const whatsappNumber = '1234567890';
        const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            let productIds = [];
            let productNames = [];

            if (isCartBooking) {
                productIds = cartItems.map(item => item.id);
                productNames = cartItems.map(item => item.name);
            } else {
                productIds = [product.id];
                productNames = [product.name];
            }

            const { data, error: supabaseError } = await supabase
                .from('bookings')
                .insert([
                    {
                        customer_name: formData.name,
                        phone_number: formData.whatsapp,
                        jewelry_item: isCartBooking ? productNames.join(', ') : product?.name
                    }
                ]);

            if (supabaseError) throw supabaseError;

            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                onClose();
                // Clear form
                setFormData({ name: '', whatsapp: '', location: '' });
            }, 2000);

        } catch (err) {
            console.error('Supabase Error details:', err);
            setError(`Database Error: ${err.message || err.details || 'Unknown error'}. Please try WhatsApp instead.`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity">
            <div className="bg-white rounded-2xl w-full max-w-md overflow-hidden shadow-2xl transform transition-all">
                <div className="p-6">
                    <div className="flex justify-between items-center mb-5">
                        <h2 className="text-2xl font-semibold text-gray-900 font-serif">
                            {isCartBooking ? 'Book Cart Items' : 'Book Now'}
                        </h2>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {!isCartBooking && product && (
                        <div className="mb-6 flex gap-4 items-center bg-gray-50 p-3 rounded-lg border border-gray-100">
                            <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-md" />
                            <div>
                                <p className="font-medium text-gray-900">{product.name}</p>
                                <p className="text-gray-500 text-sm">₹{product.price}</p>
                            </div>
                        </div>
                    )}

                    {isCartBooking && cartItems && (
                        <div className="mb-6 bg-gray-50 p-3 rounded-lg border border-gray-100">
                            <p className="font-medium text-gray-900 mb-2">Booking {cartItems.length} items:</p>
                            <ul className="text-sm text-gray-600 list-disc list-inside">
                                {cartItems.map(item => (
                                    <li key={item.id} className="truncate">{item.name}</li>
                                ))}
                            </ul>
                        </div>
                    )}

                    {success ? (
                        <div className="text-center py-8">
                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                                <svg className="w-8 h-8 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-medium text-gray-900 mb-2">Booking Successful!</h3>
                            <p className="text-gray-500">We will contact you shortly.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    required
                                    value={formData.name}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
                                    placeholder="Your full name"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">WhatsApp Number</label>
                                <input
                                    type="tel"
                                    name="whatsapp"
                                    required
                                    value={formData.whatsapp}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
                                    placeholder="e.g. +91 9876543210"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                                <input
                                    type="text"
                                    name="location"
                                    required
                                    value={formData.location}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-black outline-none transition-all"
                                    placeholder="City, State"
                                />
                            </div>

                            {error && <p className="text-red-500 text-sm">{error}</p>}

                            <div className="flex flex-col gap-3 mt-6">
                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="w-full bg-black text-white hover:bg-gray-800 transition-colors py-3 px-4 rounded-lg font-medium flex justify-center items-center"
                                >
                                    {loading ? (
                                        <span className="flex items-center gap-2">
                                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                            Submitting...
                                        </span>
                                    ) : 'Confirm Booking'}
                                </button>

                                <div className="relative flex items-center py-2">
                                    <div className="flex-grow border-t border-gray-200"></div>
                                    <span className="flex-shrink-0 mx-4 text-gray-400 text-sm">OR</span>
                                    <div className="flex-grow border-t border-gray-200"></div>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleWhatsAppBooking}
                                    className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white transition-colors py-3 px-4 rounded-lg font-medium flex justify-center items-center gap-2"
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
                                    </svg>
                                    Book via WhatsApp
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

export default BookingModal;
