export interface SettlementInfo {
    revenue_amount: string;
    user_paid_shipping_fee: string;
    platform_commission: string;
    payment_fee: string;
    affiliate_commission: string;
    tax_withheld: string;
    settlement_amount: string;
}

export interface Settlement {
    settlement_id: string;
    settlement_time: number; // timestamp
    currency: string;
    settlement_info: SettlementInfo;
    related_order_id: string;
}

export interface SettlementResponse {
    code: number;
    message: string;
    data: {
        settlement_list: Settlement[];
    };
}

export interface Product {
    product_id: string;
    product_name: string;
    description?: string;
    price?: string;
    stock?: number;
    images?: string[];
}

export interface ProductResponse {
    code: number;
    message: string;
    data: {
        product_list: Product[];
    };
}

export interface Order {
    order_id: string;
    order_status: string;
    create_time: number;
    update_time: number;
    fulfillment_sla?: {
        delivery_due_time: number;
        must_ship_before: number;
    };
    buyer_info?: {
        buyer_user_id: string;
        buyer_email: string;
        buyer_name: string;
    };
    recipient_address?: {
        full_name: string;
        phone_number: string;
        region_code: string;
        state: string;
        city: string;
        address_detail: string;
        delivery_instruction?: {
            drop_off_location: string;
            message: string;
        };
    };
    line_items?: Array<{
        sku_id: string;
        product_name: string;
        quantity: number;
        sale_price: string;
        traffic_source?: {
            source_type: string;
            campaign_id: string;
            author_id: string;
            author_username: string;
            item_id: string;
            is_affiliate_order: boolean;
        };
    }>;
    payment_info?: {
        currency: string;
        total_amount: string;
        sub_total: string;
        shipping_fee: string;
        shipping_provider_id: string;
        taxes: string;
    };
    split_order_info?: {
        must_split: boolean;
        packages: any[];
    };
}

export interface OrderResponse {
    code: number;
    message: string;
    data: {
        order_list: Order[];
    };
}

const BASE_URL = 'http://localhost:5001';

export const tiktokService = {
    async fetchSettlements(): Promise<Settlement[]> {
        try {
            const response = await fetch(`${BASE_URL}/api/finance/settlements`);
            if (!response.ok) {
                console.error(`Error fetching settlements: ${response.statusText}`);
                return [];
            }
            const data: SettlementResponse = await response.json();
            return data.data?.settlement_list || [];
        } catch (error) {
            console.error('Error fetching settlements:', error);
            return [];
        }
    },

    async fetchProducts(): Promise<Product[]> {
        try {
            const response = await fetch(`${BASE_URL}/api/products/details`);
            if (!response.ok) {
                console.error(`Error fetching products: ${response.statusText}`);
                return [];
            }
            const data: ProductResponse = await response.json();
            // Adjust based on actual API response structure if it differs
            return data.data?.product_list || [];
        } catch (error) {
            console.error('Error fetching products:', error);
            return [];
        }
    },

    async fetchOrders(): Promise<Order[]> {
        try {
            const response = await fetch(`${BASE_URL}/api/orders/detail`);
            if (!response.ok) {
                console.error(`Error fetching orders: ${response.statusText}`);
                return [];
            }
            const data: OrderResponse = await response.json();
            return data.data?.order_list || [];
        } catch (error) {
            console.error('Error fetching orders:', error);
            return [];
        }
    }
};
