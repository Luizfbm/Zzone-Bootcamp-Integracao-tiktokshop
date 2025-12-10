import 'dotenv/config';
import { tiktokSupabaseService } from '../lib/tiktokSupabaseService';

async function testSupabaseConnection() {
    console.log('🔍 Testing Supabase connection...\n');

    try {
        const orders = await tiktokSupabaseService.fetchOrders();
        console.log(`✅ Connection successful!`);
        console.log(`📊 Found ${orders.length} orders in Supabase\n`);

        if (orders.length > 0) {
            console.log('Sample order:');
            console.log(JSON.stringify(orders[0], null, 2));
        } else {
            console.log('⚠️ No orders found in Supabase.');
            console.log('💡 Run: npm run seed:tiktok to populate data');
        }
    } catch (error) {
        console.error('❌ Connection failed:', error);
    }
}

testSupabaseConnection();
