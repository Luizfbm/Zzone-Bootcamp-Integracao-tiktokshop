import 'dotenv/config';
import { tiktokService } from '../lib/tiktokService';
import { tiktokSupabaseService } from '../lib/tiktokSupabaseService';


/**
 * Seed script to populate Supabase with TikTok Shop data from mock API
 * Run with: npm run seed:tiktok
 */
async function seedTikTokData() {
    console.log('🌱 Starting TikTok Shop data seeding...');

    try {
        // 1. Fetch data from mock API
        console.log('📡 Fetching data from mock API (localhost:5001)...');
        const [orders, settlements] = await Promise.all([
            tiktokService.fetchOrders(),
            tiktokService.fetchSettlements()
        ]);

        console.log(`   ✓ Fetched ${orders.length} orders`);
        console.log(`   ✓ Fetched ${settlements.length} settlements`);

        // 2. Transform and save orders
        if (orders.length > 0) {
            console.log('\n💾 Saving orders to Supabase...');
            const transformedOrders = orders.map(order =>
                tiktokSupabaseService.transformOrderForSupabase(order)
            );

            const savedCount = await tiktokSupabaseService.saveOrders(transformedOrders);
            console.log(`   ✓ Saved ${savedCount} orders to Supabase`);

            // Show creator breakdown
            const creatorStats: Record<string, number> = {};
            transformedOrders.forEach(order => {
                const creator = order.creator_username || 'Unknown';
                creatorStats[creator] = (creatorStats[creator] || 0) + 1;
            });

            console.log('\n📊 Orders by Creator:');
            Object.entries(creatorStats)
                .sort((a, b) => b[1] - a[1])
                .forEach(([creator, count]) => {
                    console.log(`   - ${creator}: ${count} orders`);
                });
        }

        // 3. Transform and save settlements
        if (settlements.length > 0) {
            console.log('\n💰 Saving settlements to Supabase...');
            const transformedSettlements = settlements.map(settlement =>
                tiktokSupabaseService.transformSettlementForSupabase(settlement)
            );

            const savedCount = await tiktokSupabaseService.saveSettlements(transformedSettlements);
            console.log(`   ✓ Saved ${savedCount} settlements to Supabase`);
        }

        // 4. Verify data
        console.log('\n✅ Verification:');
        const [verifyOrders, verifySettlements] = await Promise.all([
            tiktokSupabaseService.fetchOrders(),
            tiktokSupabaseService.fetchSettlements()
        ]);

        console.log(`   ✓ Total orders in Supabase: ${verifyOrders.length}`);
        console.log(`   ✓ Total settlements in Supabase: ${verifySettlements.length}`);

        console.log('\n🎉 Seeding completed successfully!');
        console.log('\n💡 Next steps:');
        console.log('   1. Check Supabase dashboard to verify data');
        console.log('   2. Reload the TikTok Shop dashboard at http://localhost:5173');
        console.log('   3. Data should now be persisted in the database!');

    } catch (error) {
        console.error('\n❌ Error seeding TikTok data:', error);
        console.error('\n💡 Troubleshooting:');
        console.error('   1. Make sure the mock API is running (pm2 list)');
        console.error('   2. Check Supabase credentials in .env file');
        console.error('   3. Verify tables exist in Supabase (run tiktok_shop_schema.sql)');
        process.exit(1);
    }
}

// Run the seed script
seedTikTokData();
