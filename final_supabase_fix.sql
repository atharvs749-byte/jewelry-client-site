-- Enable Row Level Security
alter table public.products enable row level security;

-- Add a policy to allow ANYONE to read products
drop policy if exists "Allow public read access" on public.products;
create policy "Allow public read access" on public.products for select using (true);

-- Add a policy to allow ANYONE to insert products (just so our seed script works!)
drop policy if exists "Allow public insert access" on public.products;
create policy "Allow public insert access" on public.products for insert with check (true);

-- Insert initial products (skips if they already exist)
insert into public.products (id, name, price, image, description, category, material, stock_status)
values
  ('1', 'Aura Gold Necklace', 4500, '/images/gold_necklace.webp', 'A refined and understated gold-plated chain with a minimalist central motif. Perfect for everyday elegance.', 'necklaces', 'Gold-plated', 'In Stock'),
  ('2', 'Lumière Pearl Earrings', 3200, '/images/pearl_earrings.webp', 'Exquisite freshwater pearls drop earrings suspended from a delicate brass and AD stone setting.', 'earrings', 'AD Stone & Pearls', 'In Stock'),
  ('3', 'Serene Silver Bracelet', 2800, '/images/silver_bracelet.webp', 'A sleek, continuous loop of polished imitation sterling silver. Quiet luxury at its finest.', 'bracelets', 'Silver-plated', 'Low Stock'),
  ('4', 'Eternity Diamond Ring', 12500, '/images/diamond_ring.webp', 'A stunning eternity band adorned with ethically sourced AD diamonds, set in a timeless design.', 'rings', 'AD Stone', 'In Stock')
on conflict (id) do nothing;
