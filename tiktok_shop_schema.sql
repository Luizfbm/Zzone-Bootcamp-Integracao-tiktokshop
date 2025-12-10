-- TikTok Shop Tables Schema

-- 1. TikTok Shop Orders Table
CREATE TABLE IF NOT EXISTS public.tiktok_orders (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id TEXT UNIQUE NOT NULL,
    order_status TEXT NOT NULL,
    create_time BIGINT NOT NULL,
    update_time BIGINT NOT NULL,
    
    -- Buyer Information
    buyer_user_id TEXT,
    buyer_email TEXT,
    buyer_name TEXT,
    
    -- Payment Information
    currency TEXT,
    total_amount NUMERIC,
    sub_total NUMERIC,
    shipping_fee NUMERIC,
    taxes NUMERIC,
    shipping_provider_id TEXT,
    
    -- Creator Attribution
    creator_username TEXT,
    creator_id TEXT,
    source_type TEXT,
    is_affiliate_order BOOLEAN,
    campaign_id TEXT,
    
    -- Product Information
    product_name TEXT,
    quantity INTEGER,
    sale_price NUMERIC,
    sku_id TEXT,
    
    -- Delivery Information
    recipient_name TEXT,
    phone_number TEXT,
    region_code TEXT,
    state TEXT,
    city TEXT,
    address_detail TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. TikTok Shop Settlements Table
CREATE TABLE IF NOT EXISTS public.tiktok_settlements (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    settlement_id TEXT UNIQUE NOT NULL,
    settlement_time BIGINT NOT NULL,
    currency TEXT,
    
    -- Financial Breakdown
    revenue_amount NUMERIC,
    user_paid_shipping_fee NUMERIC,
    platform_commission NUMERIC,
    payment_fee NUMERIC,
    affiliate_commission NUMERIC,
    tax_withheld NUMERIC,
    settlement_amount NUMERIC,
    
    -- Related Order
    related_order_id TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. TikTok Shop Products Table
CREATE TABLE IF NOT EXISTS public.tiktok_products (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    product_id TEXT UNIQUE NOT NULL,
    product_name TEXT NOT NULL,
    product_status TEXT,
    description TEXT,
    
    -- Pricing
    price NUMERIC,
    list_price NUMERIC,
    currency TEXT,
    
    -- SKU Information
    sku_id TEXT,
    seller_sku TEXT,
    
    -- Stock
    inventory_quantity INTEGER,
    warehouse_id TEXT,
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_tiktok_orders_create_time ON public.tiktok_orders(create_time DESC);
CREATE INDEX IF NOT EXISTS idx_tiktok_orders_creator ON public.tiktok_orders(creator_username);
CREATE INDEX IF NOT EXISTS idx_tiktok_orders_status ON public.tiktok_orders(order_status);
CREATE INDEX IF NOT EXISTS idx_tiktok_orders_is_affiliate ON public.tiktok_orders(is_affiliate_order);
CREATE INDEX IF NOT EXISTS idx_tiktok_settlements_settlement_time ON public.tiktok_settlements(settlement_time DESC);

-- 5. Enable Row Level Security (opcional, para produção)
-- ALTER TABLE public.tiktok_orders ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.tiktok_settlements ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE public.tiktok_products ENABLE ROW LEVEL SECURITY;
