INSERT INTO moss_products (name, description, benefits, price_per_sqft, image_url, available)
SELECT 'Artificial Moss Wall',
       'Zero-maintenance UV-stabilized botanical panels that deliver year-round lush aesthetics in shaded or high-traffic zones.',
       'Dust-resistant foliage,UV protected outdoor grade,5-year color warranty',
       350.00,
       'https://plus.unsplash.com/premium_photo-1676321046694-a9ca1b6d4182?auto=format&fit=crop&q=80&w=1000',
       TRUE
WHERE NOT EXISTS (SELECT 1 FROM moss_products WHERE name = 'Artificial Moss Wall');

INSERT INTO moss_products (name, description, benefits, price_per_sqft, image_url, available)
SELECT 'Living Moss Wall',
       'Living, breathing hydroponic moss and plant systems engineered for maximum oxygen generation and PM2.5 capture.',
       'Real-time AQI monitoring,Lightweight hydroponic modules,Automated drip irrigation',
       450.00,
       'https://images.unsplash.com/photo-1647629317743-5b16c8848762?auto=format&fit=crop&q=80&w=1000',
       TRUE
WHERE NOT EXISTS (SELECT 1 FROM moss_products WHERE name = 'Living Moss Wall');

INSERT INTO moss_products (name, description, benefits, price_per_sqft, image_url, available)
SELECT 'Preserved Moss Wall',
       '100% preserved Scandinavian moss walls that require zero sunlight or watering while improving indoor acoustics.',
       'Natural acoustic insulation,Zero watering required,Luxury interior finish',
       1000.00,
       'https://images.unsplash.com/photo-1525498128493-380d1990a112?auto=format&fit=crop&q=80&w=1000',
       TRUE
WHERE NOT EXISTS (SELECT 1 FROM moss_products WHERE name = 'Preserved Moss Wall');

INSERT INTO moss_products (name, description, benefits, price_per_sqft, image_url, available)
SELECT 'Designer Art Wall',
       'Bespoke architectural moss and botanical branding walls crafted for corporate receptions, studios, and flagship spaces.',
       'Custom logo & pattern styling,Acoustic dampening,Statement biophilic centerpiece',
       1200.00,
       'https://images.unsplash.com/photo-1765371513276-a74f1ecbcf7d?auto=format&fit=crop&q=80&w=1000',
       TRUE
WHERE NOT EXISTS (SELECT 1 FROM moss_products WHERE name = 'Designer Art Wall');

INSERT INTO services (name, description, icon_name, price_range, features, image_url, best_for)
SELECT 'Natural Vertical Garden',
       'Living, breathing hydroponic plant systems engineered for maximum oxygen generation and PM2.5 capture.',
       'Leaf',
       '₹450 - ₹1200 / sqft',
       'Real-time AQI monitoring,Lightweight hydroponic modules,Automated drip irrigation',
       'https://images.unsplash.com/photo-1647629317743-5b16c8848762?auto=format&fit=crop&q=80&w=1000',
       'Homes, Balconies & Corporate Lobbies'
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'Natural Vertical Garden');

INSERT INTO services (name, description, icon_name, price_range, features, image_url, best_for)
SELECT 'Artificial Green Wall',
       'Zero-maintenance UV-stabilized botanical panels that deliver year-round lush aesthetics in shaded or high-traffic zones.',
       'Sparkles',
       '₹350 - ₹600 / sqft',
       'Dust-resistant foliage,UV protected outdoor grade,5-year color warranty',
       'https://plus.unsplash.com/premium_photo-1676321046694-a9ca1b6d4182?auto=format&fit=crop&q=80&w=1000',
       'Retail Stores, Cafes & Shaded Facades'
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'Artificial Green Wall');

INSERT INTO services (name, description, icon_name, price_range, features, image_url, best_for)
SELECT 'Indoor Moss Art',
       '100% preserved Scandinavian moss walls that require zero sunlight or watering while improving indoor acoustics.',
       'HeartPulse',
       '₹1000 - ₹2500 / sqft',
       'Natural acoustic insulation,Zero watering required,Bespoke logo & brand styling',
       'https://images.unsplash.com/photo-1525498128493-380d1990a112?auto=format&fit=crop&q=80&w=1000',
       'Boardrooms, Receptions & Luxury Interiors'
WHERE NOT EXISTS (SELECT 1 FROM services WHERE name = 'Indoor Moss Art');

INSERT INTO projects (title, location, category, description, image_url, before_image_url, stats)
SELECT 'The Residency Society',
       'Sector 54, Gurgaon',
       'Residential',
       'Transformed 5,000 sq.ft. of concrete residential lobby and courtyard walls into living air-purifying canopies.',
       'https://images.unsplash.com/photo-1693164533881-b8b49395b00c?auto=format&fit=crop&q=80&w=1000',
       'https://images.unsplash.com/photo-1738602869104-82628d723542?auto=format&fit=crop&q=80&w=1000',
       '-12% PM2.5,-4.5°C Cooling,400+ Plants'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'The Residency Society');

INSERT INTO projects (title, location, category, description, image_url, before_image_url, stats)
SELECT 'Global Tech Park',
       'Sector 62, Noida',
       'Corporate',
       'Installation of a 40ft tall exterior vertical facade equipped with weather-adaptive drip irrigation and soil sensors.',
       'https://images.unsplash.com/photo-1591955506264-3f5a6834570a?auto=format&fit=crop&q=80&w=1000',
       'https://images.unsplash.com/photo-1738602869104-82628d723542?auto=format&fit=crop&q=80&w=1000',
       '-15% PM2.5,-6°C Cooling,1,200+ Plants'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Global Tech Park');

INSERT INTO projects (title, location, category, description, image_url, before_image_url, stats)
SELECT 'Aurelia Design Studio',
       'Connaught Place, New Delhi',
       'Commercial',
       'Custom indoor botanical feature wall integrated with warm architectural lighting for an eco-conscious workspace.',
       'https://images.unsplash.com/photo-1765371513276-a74f1ecbcf7d?auto=format&fit=crop&q=80&w=1000',
       'https://images.unsplash.com/photo-1738602869104-82628d723542?auto=format&fit=crop&q=80&w=1000',
       '-18% CO2,-3.2°C Cooling,280+ Plants'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Aurelia Design Studio');

INSERT INTO projects (title, location, category, description, image_url, before_image_url, stats)
SELECT 'Veranda Sky Terrace',
       'Vasant Vihar, New Delhi',
       'Residential',
       'Weatherproof balcony green wall pairing aromatic herbs, ferns, and automated misting timers.',
       'https://plus.unsplash.com/premium_photo-1676321046694-a9ca1b6d4182?auto=format&fit=crop&q=80&w=1000',
       'https://images.unsplash.com/photo-1738602869104-82628d723542?auto=format&fit=crop&q=80&w=1000',
       'Zero Runoff,-4°C Shade,180+ Plants'
WHERE NOT EXISTS (SELECT 1 FROM projects WHERE title = 'Veranda Sky Terrace');
