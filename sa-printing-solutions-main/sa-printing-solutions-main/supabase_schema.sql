-- SUPABASE DATABASE SCHEMA FOR SA PRINTING SOLUTIONS

-- 1. Create Categories Table
CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    description TEXT,
    image TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 2. Create Products Table
CREATE TABLE IF NOT EXISTS products (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    category TEXT REFERENCES categories(slug) ON UPDATE CASCADE ON DELETE SET NULL,
    price NUMERIC NOT NULL,
    original_price NUMERIC NOT NULL,
    discount NUMERIC DEFAULT 0,
    images TEXT[] DEFAULT '{}'::TEXT[] NOT NULL,
    stock INTEGER DEFAULT 0,
    featured BOOLEAN DEFAULT false,
    best_seller BOOLEAN DEFAULT false,
    new_arrival BOOLEAN DEFAULT false,
    visible BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 3. Create Gallery Table
CREATE TABLE IF NOT EXISTS gallery (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    image TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 4. Create Offers Table
CREATE TABLE IF NOT EXISTS offers (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    code TEXT NOT NULL,
    discount_value TEXT NOT NULL,
    type TEXT CHECK (type IN ('festival', 'corporate', 'coupon')),
    expiry_date TIMESTAMP WITH TIME ZONE,
    banner_text TEXT,
    popup_banner BOOLEAN DEFAULT false,
    countdown_timer BOOLEAN DEFAULT false,
    enabled BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 5. Create Reviews Table
CREATE TABLE IF NOT EXISTS reviews (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    role TEXT,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    comment TEXT NOT NULL,
    photo TEXT,
    approved BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- 6. Create Settings Table
CREATE TABLE IF NOT EXISTS settings (
    id TEXT PRIMARY KEY DEFAULT 'global_settings',
    name TEXT NOT NULL,
    tagline TEXT,
    phone1 TEXT,
    phone2 TEXT,
    whatsapp TEXT,
    instagram TEXT,
    email TEXT,
    address TEXT,
    google_maps_iframe TEXT,
    business_hours JSONB NOT NULL,
    seo JSONB NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Enable RLS (Row Level Security) and Policies as needed
-- Note: Under general setup, you can allow SELECT statements publicly and protect INSERT/UPDATE/DELETE to authenticated users.
