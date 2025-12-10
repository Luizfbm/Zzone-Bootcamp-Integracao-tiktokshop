import { supabase } from './supabase';

// TypeScript interfaces matching Supabase schema
export interface TikTokOrder {
    id?: string;
    order_id: string;
    order_status: string;
    create_time: number;
    update_time: number;

    // Buyer Information
    buyer_user_id?: string;
    buyer_email?: string;
    buyer_name?: string;

    // Payment Information
    currency?: string;
    total_amount?: number;
    sub_total?: number;
    shipping_fee?: number;
    taxes?: number;
    shipping_provider_id?: string;

    // Creator Attribution
    creator_username?: string;
    creator_id?: string;
    source_type?: string;
    is_affiliate_order?: boolean;
    campaign_id?: string;

    // Product Information
    product_name?: string;
    quantity?: number;
    sale_price?: number;
    sku_id?: string;

    // Delivery Information
    recipient_name?: string;
    phone_number?: string;
    region_code?: string;
    state?: string;
    city?: string;
    address_detail?: string;
}

export interface TikTokSettlement {
    id?: string;
    settlement_id: string;
    settlement_time: number;
    currency?: string;

    // Financial Breakdown
    revenue_amount?: number;
    user_paid_shipping_fee?: number;
    platform_commission?: number;
    payment_fee?: number;
    affiliate_commission?: number;
    tax_withheld?: number;
    settlement_amount?: number;

    related_order_id?: string;
}

export const tiktokSupabaseService = {
    /**
     * Fetch all orders from Supabase, ordered by creation time (newest first)
     */
    async fetchOrders(): Promise<TikTokOrder[]> {
        try {
            const { data, error } = await supabase
                .from('tiktok_orders')
                .select('*')
                .order('create_time', { ascending: false });

            if (error) {
                console.error('Error fetching TikTok orders from Supabase:', error);
                return [];
            }

            return data || [];
        } catch (error) {
            console.error('Exception fetching TikTok orders:', error);
            return [];
        }
    },

    /**
     * Save a single order to Supabase
     */
    async saveOrder(order: TikTokOrder): Promise<boolean> {
        try {
            const { error } = await supabase
                .from('tiktok_orders')
                .upsert(order, { onConflict: 'order_id' });

            if (error) {
                console.error('Error saving TikTok order to Supabase:', error);
                return false;
            }

            return true;
        } catch (error) {
            console.error('Exception saving TikTok order:', error);
            return false;
        }
    },

    /**
     * Save multiple orders to Supabase in bulk
     */
    async saveOrders(orders: TikTokOrder[]): Promise<number> {
        try {
            const { data, error } = await supabase
                .from('tiktok_orders')
                .upsert(orders, { onConflict: 'order_id' });

            if (error) {
                console.error('Error bulk saving TikTok orders to Supabase:', error);
                return 0;
            }

            return orders.length;
        } catch (error) {
            console.error('Exception bulk saving TikTok orders:', error);
            return 0;
        }
    },

    /**
     * Fetch all settlements from Supabase
     */
    async fetchSettlements(): Promise<TikTokSettlement[]> {
        try {
            const { data, error } = await supabase
                .from('tiktok_settlements')
                .select('*')
                .order('settlement_time', { ascending: false });

            if (error) {
                console.error('Error fetching TikTok settlements from Supabase:', error);
                return [];
            }

            return data || [];
        } catch (error) {
            console.error('Exception fetching TikTok settlements:', error);
            return [];
        }
    },

    /**
     * Save settlements to Supabase
     */
    async saveSettlements(settlements: TikTokSettlement[]): Promise<number> {
        try {
            const { error } = await supabase
                .from('tiktok_settlements')
                .upsert(settlements, { onConflict: 'settlement_id' });

            if (error) {
                console.error('Error saving TikTok settlements to Supabase:', error);
                return 0;
            }

            return settlements.length;
        } catch (error) {
            console.error('Exception saving TikTok settlements:', error);
            return 0;
        }
    },

    /**
     * Transform mock API order to Supabase format
     */
    transformOrderForSupabase(mockOrder: any): TikTokOrder {
        const lineItem = mockOrder.line_items?.[0];
        const trafficSource = lineItem?.traffic_source;

        return {
            order_id: mockOrder.order_id,
            order_status: mockOrder.order_status,
            create_time: mockOrder.create_time,
            update_time: mockOrder.update_time,

            buyer_user_id: mockOrder.buyer_info?.buyer_user_id,
            buyer_email: mockOrder.buyer_info?.buyer_email,
            buyer_name: mockOrder.buyer_info?.buyer_name,

            currency: mockOrder.payment_info?.currency,
            total_amount: parseFloat(mockOrder.payment_info?.total_amount || '0'),
            sub_total: parseFloat(mockOrder.payment_info?.sub_total || '0'),
            shipping_fee: parseFloat(mockOrder.payment_info?.shipping_fee || '0'),
            taxes: parseFloat(mockOrder.payment_info?.taxes || '0'),
            shipping_provider_id: mockOrder.payment_info?.shipping_provider_id,

            creator_username: trafficSource?.author_username,
            creator_id: trafficSource?.author_id,
            source_type: trafficSource?.source_type,
            is_affiliate_order: trafficSource?.is_affiliate_order,
            campaign_id: trafficSource?.campaign_id,

            product_name: lineItem?.product_name,
            quantity: lineItem?.quantity,
            sale_price: parseFloat(lineItem?.sale_price || '0'),
            sku_id: lineItem?.sku_id,

            recipient_name: mockOrder.recipient_address?.full_name,
            phone_number: mockOrder.recipient_address?.phone_number,
            region_code: mockOrder.recipient_address?.region_code,
            state: mockOrder.recipient_address?.state,
            city: mockOrder.recipient_address?.city,
            address_detail: mockOrder.recipient_address?.address_detail
        };
    },

    /**
     * Transform mock API settlement to Supabase format
     */
    transformSettlementForSupabase(mockSettlement: any): TikTokSettlement {
        const info = mockSettlement.settlement_info || {};

        return {
            settlement_id: mockSettlement.settlement_id,
            settlement_time: mockSettlement.settlement_time,
            currency: mockSettlement.currency,

            revenue_amount: parseFloat(info.revenue_amount || '0'),
            user_paid_shipping_fee: parseFloat(info.user_paid_shipping_fee || '0'),
            platform_commission: parseFloat(info.platform_commission || '0'),
            payment_fee: parseFloat(info.payment_fee || '0'),
            affiliate_commission: parseFloat(info.affiliate_commission || '0'),
            tax_withheld: parseFloat(info.tax_withheld || '0'),
            settlement_amount: parseFloat(info.settlement_amount || '0'),

            related_order_id: mockSettlement.related_order_id
        };
    }
};
