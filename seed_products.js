import { createClient } from '@supabase/supabase-js';
import fs from 'fs';

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

const supabase = createClient(supabaseUrl, supabaseKey);

const products = [
    {
        id: "1",
        name: "Aura Gold Necklace",
        price: 4500,
        image: "/images/gold_necklace.webp",
        description: "A refined and understated gold-plated chain with a minimalist central motif. Perfect for everyday elegance.",
        category: "necklaces",
        material: "Gold-plated",
        stock_status: "In Stock"
    },
    {
        id: "2",
        name: "Lumière Pearl Earrings",
        price: 3200,
        image: "/images/pearl_earrings.webp",
        description: "Exquisite freshwater pearls drop earrings suspended from a delicate brass and AD stone setting.",
        category: "earrings",
        material: "AD Stone & Pearls",
        stock_status: "In Stock"
    },
    {
        id: "3",
        name: "Serene Silver Bracelet",
        price: 2800,
        image: "/images/silver_bracelet.webp",
        description: "A sleek, continuous loop of polished imitation sterling silver. Quiet luxury at its finest.",
        category: "bracelets",
        material: "Silver-plated",
        stock_status: "Low Stock"
    },
    {
        id: "4",
        name: "Eternity Diamond Ring",
        price: 12500,
        image: "/images/diamond_ring.webp",
        description: "A stunning eternity band adorned with ethically sourced AD diamonds, set in a timeless design.",
        category: "rings",
        material: "AD Stone",
        stock_status: "In Stock"
    }
];

async function seedProducts() {
    console.log('Seeding products to Supabase...');
    const { data, error } = await supabase.from('products').insert(products);

    if (error) {
        console.error('Error seeding products:', error);
    } else {
        console.log('Successfully seeded products!');
    }
}

seedProducts();
