-- Disable Row Level Security on TikTok Shop tables 
-- This allows the application to insert/update/delete data freely

ALTER TABLE public.tiktok_orders DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.tiktok_settlements DISABLE ROW LEVEL SECURITY;
ALTER TABLE public.tiktok_products DISABLE ROW LEVEL SECURITY;

-- Alternatively, if you want to keep RLS but allow all operations:
-- CREATE POLICY "Allow all operations" ON public.tiktok_orders FOR ALL USING (true) WITH CHECK (true);
-- CREATE POLICY "Allow all operations" ON public.tiktok_settlements FOR ALL USING (true) WITH CHECK (true);
-- CREATE POLICY "Allow all operations" ON public.tiktok_products FOR ALL USING (true) WITH CHECK (true);
