import React, { useState } from 'react';
import { X, MessageCircle } from 'lucide-react';

const WhatsAppModal = ({ isOpen, onClose, product, phoneNumber }) => {
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        pincode: ''
    });

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleConfirm = (e) => {
        e.preventDefault();
        const { name, address, pincode } = formData;

        const message = `Hi! I'd like to order *${product.name}* for ₹${product.price.toLocaleString('en-IN')}.\n\n*My Details:*\nName: ${name}\nAddress: ${address}\nPincode: ${pincode}`;
        const encodedMessage = encodeURIComponent(message);
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

        window.open(whatsappUrl, '_blank');
        onClose();
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-4 bg-textMain/40 backdrop-blur-sm transition-opacity duration-500">
            <div
                className="bg-background rounded-lg shadow-2xl w-full max-w-md overflow-hidden relative animate-in fade-in zoom-in duration-500 p-8"
                role="dialog"
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-textMain/50 hover:text-textMain transition-colors duration-300"
                >
                    <X size={20} />
                </button>

                <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-accentSag/10 rounded-full flex items-center justify-center mx-auto mb-4">
                        <MessageCircle className="text-accentSag" size={24} />
                    </div>
                    <h2 className="font-lora text-2xl text-textMain mb-2">Order via WhatsApp</h2>
                    <p className="font-inter text-sm text-textMain/60 leading-relaxed">
                        Please provide your delivery details to proceed with the order for <span className="text-textMain">{product.name}</span>.
                    </p>
                </div>

                <form onSubmit={handleConfirm} className="space-y-5">
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-textMain/70 mb-2">Full Name</label>
                        <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full bg-white border border-textMain/10 rounded p-3 text-textMain focus:outline-none focus:border-accentSag transition-colors duration-300"
                            placeholder="E.g. Jane Doe"
                        />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-textMain/70 mb-2">Full Delivery Address</label>
                        <textarea
                            name="address"
                            required
                            value={formData.address}
                            onChange={handleChange}
                            className="w-full bg-white border border-textMain/10 rounded p-3 text-textMain focus:outline-none focus:border-accentSag transition-colors duration-300 resize-none h-24"
                            placeholder="Enter your complete address"
                        />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-widest text-textMain/70 mb-2">Pincode</label>
                        <input
                            type="text"
                            name="pincode"
                            required
                            value={formData.pincode}
                            onChange={handleChange}
                            className="w-full bg-white border border-textMain/10 rounded p-3 text-textMain focus:outline-none focus:border-accentSag transition-colors duration-300"
                            placeholder="e.g. 100001"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-accentSag text-white font-medium py-4 rounded-lg hover:bg-accentSag/90 transition-colors duration-500 shadow-md shadow-accentSag/20 mt-4"
                    >
                        Confirm & Send on WhatsApp
                    </button>
                </form>
            </div>
        </div>
    );
};

export default WhatsAppModal;
