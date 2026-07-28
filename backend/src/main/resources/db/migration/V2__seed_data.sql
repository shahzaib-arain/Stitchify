-- ============================================================
-- Stitchify Seed Data
-- V2 — Initial Seed (Categories, Design Areas, Products, Stickers, Admin)
-- ============================================================

-- ── Categories ──────────────────────────────────────────────
INSERT INTO categories (name, slug, description, sort_order) VALUES
  ('Shirts',   'shirts',   'Premium heavyweight cotton shirts for customization', 1),
  ('Hoodies',  'hoodies',  'Premium pullover and zip-up hoodies',                2),
  ('Polos',    'polos',    'Classic polo shirts with collar customization',       3),
  ('Pants',    'pants',    'Custom cargo and chino pants',                       4),
  ('Joggers',  'joggers',  'Comfortable jogger pants for everyday wear',         5),
  ('Caps',     'caps',     'Embroidery-ready structured and unstructured caps',  6)
ON CONFLICT (slug) DO NOTHING;

-- ── Design Areas ─────────────────────────────────────────────
INSERT INTO design_areas (id, label, width, height, pos_x, pos_y) VALUES
  -- Shirt / Hoodie
  ('front',         'Front Chest',      30, 35, 35.0, 25.0),
  ('back',          'Full Back',        40, 45, 30.0, 20.0),
  ('left-sleeve',   'Left Sleeve',      15, 20, 5.0,  35.0),
  ('right-sleeve',  'Right Sleeve',     15, 20, 80.0, 35.0),
  ('pocket',        'Chest Pocket',     10, 10, 15.0, 30.0),
  ('collar',        'Collar / Neck',    20,  8, 40.0, 10.0),
  -- Pants / Joggers
  ('front-pants',   'Front Panel',      25, 35, 37.5, 20.0),
  ('back-pants',    'Back Panel',       25, 35, 37.5, 20.0),
  ('left-leg',      'Left Leg',         15, 30, 20.0, 40.0),
  ('right-leg',     'Right Leg',        15, 30, 65.0, 40.0),
  ('waist-band',    'Waistband',        50, 10, 25.0, 5.0),
  -- Caps
  ('cap-front',     'Cap Front Panel',  20, 15, 40.0, 30.0),
  ('cap-back',      'Cap Back Strap',   15, 10, 42.5, 70.0)
ON CONFLICT (id) DO NOTHING;

-- ── Super Admin User ─────────────────────────────────────────
-- Password for both is 'admin123' — BCrypt hash (cost 12)
INSERT INTO users (id, email, password_hash, name, phone, role)
VALUES (
  'a0000000-0000-0000-0000-000000000001',
  'superadmin@stitchify.com',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.PaqK.m',
  'Super Admin',
  '+92 300 0000000',
  'SUPER_ADMIN'
),
(
  'a0000000-0000-0000-0000-000000000002',
  'admin@stitchify.com',
  '$2a$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj/RK.PaqK.m',
  'Admin',
  '+92 300 0000001',
  'ADMIN'
)
ON CONFLICT (email) DO NOTHING;

-- ── Prompt Usage for admin users ─────────────────────────────
INSERT INTO user_prompt_usages (user_id, prompts_used, prompts_limit) VALUES
  ('a0000000-0000-0000-0000-000000000001', 0, 999),
  ('a0000000-0000-0000-0000-000000000002', 0, 999)
ON CONFLICT (user_id) DO NOTHING;

-- ── Sample Products ──────────────────────────────────────────
INSERT INTO products (id, slug, name, tagline, description, category_id, price, compare_at_price, currency, material, rating, review_count, stock, is_featured, is_new, is_bestseller, tags, status)
VALUES
(
  'b0000000-0000-0000-0000-000000000001',
  'obsidian-heavyweight-tee',
  'Obsidian Heavyweight Tee',
  'SHIRTS • 340 GSM Premium Cotton',
  'The heaviest, most premium blank T-shirt in our catalog. Crafted from 340 GSM ring-spun combed cotton, this oversized blank is built for bold, full-coverage DTF prints. Drop-shoulder fit, ribbed collar, double-stitched hem.',
  (SELECT id FROM categories WHERE slug = 'shirts'),
  2999.00, 3999.00, 'PKR', '340 GSM Ring-Spun Combed Cotton',
  4.9, 247, 500, TRUE, TRUE, TRUE,
  ARRAY['heavyweight','oversized','streetwear','premium','shirts'],
  'active'
),
(
  'b0000000-0000-0000-0000-000000000002',
  'phantom-pullover-hoodie',
  'Phantom Pullover Hoodie',
  'HOODIES • 400 GSM French Terry',
  'Ultra-premium French terry pullover hoodie. 400 GSM for unmatched warmth and structure. Kangaroo pocket, ribbed cuffs, and a wide body for maximum customization canvas.',
  (SELECT id FROM categories WHERE slug = 'hoodies'),
  4499.00, 5999.00, 'PKR', '400 GSM French Terry Cotton',
  4.8, 189, 300, TRUE, TRUE, FALSE,
  ARRAY['hoodie','pullover','streetwear','premium','french-terry'],
  'active'
),
(
  'b0000000-0000-0000-0000-000000000003',
  'void-cargo-pants',
  'Void Cargo Pants',
  'PANTS • 280 GSM Ripstop Twill',
  'Premium technical cargo pants with 6 utility pockets. 280 GSM ripstop twill construction for durability. Adjustable ankle, drawstring waist, and wide leg silhouette.',
  (SELECT id FROM categories WHERE slug = 'pants'),
  5499.00, 6999.00, 'PKR', '280 GSM Ripstop Twill',
  4.7, 94, 150, TRUE, FALSE, FALSE,
  ARRAY['cargo','pants','streetwear','premium','technical'],
  'active'
),
(
  'b0000000-0000-0000-0000-000000000004',
  'monolith-cap',
  'Monolith Structured Cap',
  'CAPS • 6-Panel Structured',
  'Premium 6-panel structured baseball cap with a firm front panel perfect for embroidery. 100% cotton twill, adjustable snap-back closure.',
  (SELECT id FROM categories WHERE slug = 'caps'),
  1799.00, 2499.00, 'PKR', '100% Cotton Twill',
  4.6, 312, 800, FALSE, TRUE, TRUE,
  ARRAY['cap','headwear','streetwear','embroidery'],
  'active'
);

-- ── Product Images ────────────────────────────────────────────
INSERT INTO product_images (product_id, image_url, alt_text, display_order) VALUES
  ('b0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=1000&auto=format&fit=crop', 'Obsidian Heavyweight Tee Front', 0),
  ('b0000000-0000-0000-0000-000000000001', 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?q=80&w=1000&auto=format&fit=crop', 'Obsidian Heavyweight Tee Back', 1),
  ('b0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1556821840-3a63f15732ce?q=80&w=1000&auto=format&fit=crop', 'Phantom Pullover Hoodie Front', 0),
  ('b0000000-0000-0000-0000-000000000002', 'https://images.unsplash.com/photo-1578768079052-aa76e52ff947?q=80&w=1000&auto=format&fit=crop', 'Phantom Pullover Hoodie Back', 1),
  ('b0000000-0000-0000-0000-000000000003', 'https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=1000&auto=format&fit=crop', 'Void Cargo Pants Front', 0),
  ('b0000000-0000-0000-0000-000000000004', 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=1000&auto=format&fit=crop', 'Monolith Cap Front', 0);

-- ── Product Colors ────────────────────────────────────────────
INSERT INTO product_colors (product_id, name, hex, stock) VALUES
  ('b0000000-0000-0000-0000-000000000001', 'Obsidian Black',  '#0D0D0D', 200),
  ('b0000000-0000-0000-0000-000000000001', 'Pure White',      '#F9FAFB', 150),
  ('b0000000-0000-0000-0000-000000000001', 'Vintage Washed',  '#A0916A', 100),
  ('b0000000-0000-0000-0000-000000000001', 'Slate Charcoal',  '#334155', 50),
  ('b0000000-0000-0000-0000-000000000002', 'Phantom Black',   '#111111', 120),
  ('b0000000-0000-0000-0000-000000000002', 'Ash Grey',        '#9CA3AF', 100),
  ('b0000000-0000-0000-0000-000000000002', 'Navy Storm',      '#1E3A5F', 80),
  ('b0000000-0000-0000-0000-000000000003', 'Onyx Black',      '#1A1A1A', 80),
  ('b0000000-0000-0000-0000-000000000003', 'Sand Tan',        '#C8A97E', 70),
  ('b0000000-0000-0000-0000-000000000004', 'Pitch Black',     '#000000', 400),
  ('b0000000-0000-0000-0000-000000000004', 'Vintage Khaki',   '#BDA98B', 300),
  ('b0000000-0000-0000-0000-000000000004', 'Dark Navy',       '#0F172A', 100);

-- ── Product Sizes ─────────────────────────────────────────────
INSERT INTO product_sizes (product_id, size_value, sort_order) VALUES
  ('b0000000-0000-0000-0000-000000000001', 'S',  0),
  ('b0000000-0000-0000-0000-000000000001', 'M',  1),
  ('b0000000-0000-0000-0000-000000000001', 'L',  2),
  ('b0000000-0000-0000-0000-000000000001', 'XL', 3),
  ('b0000000-0000-0000-0000-000000000001', '2XL', 4),
  ('b0000000-0000-0000-0000-000000000002', 'S',  0),
  ('b0000000-0000-0000-0000-000000000002', 'M',  1),
  ('b0000000-0000-0000-0000-000000000002', 'L',  2),
  ('b0000000-0000-0000-0000-000000000002', 'XL', 3),
  ('b0000000-0000-0000-0000-000000000002', '2XL', 4),
  ('b0000000-0000-0000-0000-000000000003', 'S',  0),
  ('b0000000-0000-0000-0000-000000000003', 'M',  1),
  ('b0000000-0000-0000-0000-000000000003', 'L',  2),
  ('b0000000-0000-0000-0000-000000000003', 'XL', 3),
  ('b0000000-0000-0000-0000-000000000004', 'One Size', 0);

-- ── Product Design Areas ──────────────────────────────────────
INSERT INTO product_design_areas (product_id, design_area_id, sort_order) VALUES
  ('b0000000-0000-0000-0000-000000000001', 'front',        0),
  ('b0000000-0000-0000-0000-000000000001', 'back',         1),
  ('b0000000-0000-0000-0000-000000000001', 'left-sleeve',  2),
  ('b0000000-0000-0000-0000-000000000001', 'right-sleeve', 3),
  ('b0000000-0000-0000-0000-000000000001', 'pocket',       4),
  ('b0000000-0000-0000-0000-000000000002', 'front',        0),
  ('b0000000-0000-0000-0000-000000000002', 'back',         1),
  ('b0000000-0000-0000-0000-000000000002', 'left-sleeve',  2),
  ('b0000000-0000-0000-0000-000000000002', 'right-sleeve', 3),
  ('b0000000-0000-0000-0000-000000000003', 'front-pants',  0),
  ('b0000000-0000-0000-0000-000000000003', 'back-pants',   1),
  ('b0000000-0000-0000-0000-000000000003', 'left-leg',     2),
  ('b0000000-0000-0000-0000-000000000003', 'right-leg',    3),
  ('b0000000-0000-0000-0000-000000000004', 'cap-front',    0),
  ('b0000000-0000-0000-0000-000000000004', 'cap-back',     1);

-- ── Sticker Library ────────────────────────────────────────────
INSERT INTO stickers (name, category, image_url, preview_url, tags, is_premium) VALUES
  ('Samurai Moon',       'anime',      '/designs/anime/samurai-moon.png',         '/designs/anime/samurai-moon.png',        ARRAY['anime','samurai','japanese','irezumi'], FALSE),
  ('Koi Dragon',         'anime',      '/designs/anime/koi-dragon.png',           '/designs/anime/koi-dragon.png',          ARRAY['anime','koi','dragon','japanese'],      FALSE),
  ('Cyber Skull',        'cyberpunk',  '/designs/cyberpunk/cyber-skull.png',      '/designs/cyberpunk/cyber-skull.png',     ARRAY['cyberpunk','skull','neon','dark'],      FALSE),
  ('Neon City',          'cyberpunk',  '/designs/cyberpunk/neon-city.png',        '/designs/cyberpunk/neon-city.png',       ARRAY['cyberpunk','city','neon','skyline'],    TRUE),
  ('Apex Controller',    'gaming',     '/designs/gaming/apex-controller.png',     '/designs/gaming/apex-controller.png',   ARRAY['gaming','controller','pixel','retro'],  FALSE),
  ('Street Dragon',      'streetwear', '/designs/streetwear/street-dragon.png',   '/designs/streetwear/street-dragon.png', ARRAY['streetwear','dragon','fire','bold'],    FALSE),
  ('Minimal Arc',        'minimal',    '/designs/minimal/minimal-arc.png',        '/designs/minimal/minimal-arc.png',      ARRAY['minimal','geometric','line','clean'],   FALSE),
  ('Sacred Geometry',    'abstract',   '/designs/abstract/sacred-geometry.png',   '/designs/abstract/sacred-geometry.png', ARRAY['abstract','sacred','geometry','lines'], TRUE),
  ('Speed Stripes',      'cars',       '/designs/cars/speed-stripes.png',         '/designs/cars/speed-stripes.png',       ARRAY['cars','speed','racing','automotive'],   FALSE),
  ('Vintage Rose',       'vintage',    '/designs/vintage/vintage-rose.png',       '/designs/vintage/vintage-rose.png',     ARRAY['vintage','rose','floral','retro'],      FALSE),
  ('Crown Monogram',     'luxury',     '/designs/luxury/crown-monogram.png',      '/designs/luxury/crown-monogram.png',    ARRAY['luxury','crown','monogram','gold'],     TRUE),
  ('Soccer Impact',      'sports',     '/designs/sports/soccer-impact.png',       '/designs/sports/soccer-impact.png',     ARRAY['sports','soccer','football','action'],  FALSE);

-- ── Coupons ────────────────────────────────────────────────────
INSERT INTO coupons (code, discount_percentage, min_order_value, usage_limit, is_active) VALUES
  ('STITCH10', 10.00, 1000, NULL, TRUE),
  ('LAUNCH20', 20.00, 2000, 500,  TRUE),
  ('VIP30',    30.00, 5000, 100,  TRUE)
ON CONFLICT (code) DO NOTHING;
