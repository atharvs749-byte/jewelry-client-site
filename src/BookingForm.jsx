import { useState } from 'react';
import { supabase } from './supabaseClient';

export default function BookingForm({ itemName }) {
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [loading, setLoading] = useState(false);

    const handleBooking = async (e) => {
        e.preventDefault();
        setLoading(true);

        const { data, error } = await supabase
            .from('bookings')
            .insert([
                { customer_name: name, phone_number: phone, jewelry_item: itemName }
            ]);

        if (error) {
            alert("Error booking item: " + error.message);
        } else {
            alert(`Success! ${name}, your booking for ${itemName} is confirmed.`);
            setName('');
            setPhone('');
        }
        setLoading(false);
    };

    return (
        <form onSubmit={handleBooking} className="p-4 border rounded shadow-md bg-white">
            <h3 className="text-lg font-bold mb-2">Book {itemName}</h3>
            <input
                type="text" placeholder="Your Name" value={name}
                onChange={(e) => setName(e.target.value)} required
                className="block w-full mb-2 p-2 border rounded"
            />
            <input
                type="tel" placeholder="WhatsApp Number" value={phone}
                onChange={(e) => setPhone(e.target.value)} required
                className="block w-full mb-4 p-2 border rounded"
            />
            <button
                type="submit" disabled={loading}
                className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
            >
                {loading ? 'Booking...' : 'Confirm Booking'}
            </button>
        </form>
    );
}