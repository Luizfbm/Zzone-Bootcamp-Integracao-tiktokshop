-- 1. Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 2. Creators Table
CREATE TABLE IF NOT EXISTS public.creators (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    handle TEXT NOT NULL,
    avatar_url TEXT,
    platform TEXT,
    followers_count TEXT,
    engagement_rate NUMERIC,
    status TEXT DEFAULT 'pending',
    tags TEXT[],
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Campaigns Table
CREATE TABLE IF NOT EXISTS public.campaigns (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name TEXT NOT NULL,
    status TEXT,
    budget NUMERIC,
    spent NUMERIC,
    start_date DATE,
    end_date DATE,
    creators_count INT,
    reach TEXT,
    conversions INT
);

-- 4. Trackings Table
CREATE TABLE IF NOT EXISTS public.trackings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    creator_id UUID REFERENCES public.creators(id),
    video_title TEXT,
    link_url TEXT,
    views TEXT,
    clicks INT,
    conversions INT,
    status TEXT,
    last_update TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Seedings Table
CREATE TABLE IF NOT EXISTS public.seedings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_name TEXT,
    creator_id UUID REFERENCES public.creators(id),
    status TEXT,
    sent_date DATE,
    tracking_code TEXT,
    feedback TEXT
);

-- 6. Finance Transactions
CREATE TABLE IF NOT EXISTS public.finance_transactions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    description TEXT,
    type TEXT,
    amount NUMERIC,
    category TEXT,
    date DATE
);

-- 7. Notifications
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT,
    message TEXT,
    status TEXT,
    sent_at TIMESTAMP WITH TIME ZONE,
    recipients_count INT,
    opened_count INT
);

-- 8. Social Mentions
CREATE TABLE IF NOT EXISTS public.social_mentions (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_handle TEXT,
    content TEXT,
    platform TEXT,
    sentiment TEXT,
    likes INT,
    posted_at TIMESTAMP WITH TIME ZONE
);

-- 9. Insert Initial Mock Data (Creators)
INSERT INTO public.creators (name, handle, avatar_url, platform, followers_count, engagement_rate, status, tags) VALUES
('Maria Silveira', '@mariasilveira', 'https://placehold.co/48/3b82f6/white?text=MS', 'tiktok', '1.2M', 4.8, 'active', ARRAY['Beauty', 'Lifestyle']),
('João Reviews', '@joaoreviews', 'https://placehold.co/48/8b5cf6/white?text=JR', 'youtube', '890K', 5.2, 'active', ARRAY['Tech', 'Reviews']),
('Ana Beleza', '@anabeleza', 'https://placehold.co/48/ec4899/white?text=AB', 'instagram', '650K', 3.9, 'pending', ARRAY['Makeup', 'Fashion']),
('Pedro Tech', '@pedrotech', 'https://placehold.co/48/10b981/white?text=PT', 'tiktok', '420K', 4.1, 'active', ARRAY['Tech', 'Gaming']),
('Carla Fitness', '@carlafitness', 'https://placehold.co/48/f59e0b/white?text=CF', 'instagram', '380K', 6.2, 'active', ARRAY['Fitness', 'Health']);

-- 10. Insert Initial Mock Data (Campaigns)
INSERT INTO public.campaigns (name, status, budget, spent, start_date, end_date, creators_count, reach, conversions) VALUES
('Black Friday 2024', 'active', 15000, 8500, '2024-11-20', '2024-11-30', 12, '2.4M', 1240),
('Lançamento Produto X', 'active', 8000, 3200, '2024-12-01', '2024-12-15', 8, '890K', 456),
('Campanha de Natal', 'scheduled', 20000, 0, '2024-12-20', '2024-12-25', 15, '0', 0);
