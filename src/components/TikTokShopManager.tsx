import React, { useState, useMemo, useEffect } from 'react';
import { tiktokService } from '../lib/tiktokService';
import { tiktokSupabaseService } from '../lib/tiktokSupabaseService';
import {
    LayoutDashboard,
    Users,
    Megaphone,
    Radio,
    Target,
    Gift,
    CreditCard,
    Bell,
    Settings,
    HelpCircle,
    ChevronDown,
    TrendingUp,
    Heart,
    Eye,
    ShoppingCart,
    Play,
    Star,
    MoreHorizontal,
    ArrowUpRight,
    ArrowDownRight,
    Filter,
    X,
    Search,
    Download,
    Calendar
} from 'lucide-react';
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    AreaChart,
    Area
} from 'recharts';
import { cn } from '../lib/utils';

// --- MOCK DATA ---
const creatorsData = {
    all: {
        name: 'Todos os Creators',
        totalSales: 1220,
        totalLikes: '186.4K',
        totalViews: '4.8M',
        conversion: 2.8,
        roi: 320,
        investimento: 8500,
        retorno: 35700,
        salesChange: '+12.5%',
        likesChange: '+8.2%',
        viewsChange: '+15.3%',
        conversionChange: '-0.3%',
        chartData: [
            { name: 'Seg', vendas: 120, faturamento: 4200 },
            { name: 'Ter', vendas: 95, faturamento: 3325 },
            { name: 'Qua', vendas: 180, faturamento: 6300 },
            { name: 'Qui', vendas: 145, faturamento: 5075 },
            { name: 'Sex', vendas: 210, faturamento: 7350 },
            { name: 'Sáb', vendas: 280, faturamento: 9800 },
            { name: 'Dom', vendas: 190, faturamento: 6650 },
        ],
        videos: [
            { id: 1, title: "Como usar o produto em 30 segundos", thumbnail: "https://placehold.co/120x80/3b82f6/white?text=TOP+1", sales: 2340, likes: "45.2K", views: "1.2M", conversion: 3.2, trending: true, creator: "@mariasilveira" },
            { id: 2, title: "Unboxing ASMR do Kit Completo", thumbnail: "https://placehold.co/120x80/8b5cf6/white?text=TOP+2", sales: 1890, likes: "38.1K", views: "890K", conversion: 2.8, trending: true, creator: "@joaoreviews" },
            { id: 3, title: "Review honesto após 30 dias", thumbnail: "https://placehold.co/120x80/ec4899/white?text=TOP+3", sales: 1456, likes: "29.4K", views: "650K", conversion: 2.4, trending: false, creator: "@anabeleza" },
            { id: 4, title: "Comparativo com concorrentes", thumbnail: "https://placehold.co/120x80/f97316/white?text=TOP+4", sales: 1120, likes: "22.8K", views: "520K", conversion: 2.1, trending: false, creator: "@pedrotech" },
        ]
    },
    mariasilveira: {
        name: '@mariasilveira',
        avatar: "https://placehold.co/48/3b82f6/white?text=MS",
        followers: "1.2M",
        totalSales: 458,
        totalLikes: '68.5K',
        totalViews: '1.8M',
        conversion: 4.2,
        roi: 520,
        investimento: 2400,
        retorno: 14880,
        salesChange: '+18.2%',
        likesChange: '+12.1%',
        viewsChange: '+22.4%',
        conversionChange: '+0.8%',
        badge: "Top Seller",
        chartData: [
            { name: 'Seg', vendas: 45, faturamento: 1575 },
            { name: 'Ter', vendas: 38, faturamento: 1330 },
            { name: 'Qua', vendas: 72, faturamento: 2520 },
            { name: 'Qui', vendas: 58, faturamento: 2030 },
            { name: 'Sex', vendas: 85, faturamento: 2975 },
            { name: 'Sáb', vendas: 98, faturamento: 3430 },
            { name: 'Dom', vendas: 62, faturamento: 2170 },
        ],
        videos: [
            { id: 1, title: "Minha rotina de skincare completa", thumbnail: "https://placehold.co/120x80/3b82f6/white?text=MS+1", sales: 1240, likes: "28.5K", views: "680K", conversion: 4.8, trending: true, creator: "@mariasilveira" },
            { id: 2, title: "Testando o produto por 7 dias", thumbnail: "https://placehold.co/120x80/3b82f6/white?text=MS+2", sales: 890, likes: "22.1K", views: "520K", conversion: 4.1, trending: true, creator: "@mariasilveira" },
            { id: 3, title: "Get ready with me + review", thumbnail: "https://placehold.co/120x80/3b82f6/white?text=MS+3", sales: 620, likes: "17.9K", views: "380K", conversion: 3.8, trending: false, creator: "@mariasilveira" },
        ]
    },
    joaoreviews: {
        name: '@joaoreviews',
        avatar: "https://placehold.co/48/8b5cf6/white?text=JR",
        followers: "890K",
        totalSales: 324,
        totalLikes: '52.3K',
        totalViews: '1.4M',
        conversion: 3.8,
        roi: 420,
        investimento: 1800,
        retorno: 9360,
        salesChange: '+14.5%',
        likesChange: '+9.8%',
        viewsChange: '+18.2%',
        conversionChange: '+0.4%',
        badge: "Rising Star",
        chartData: [
            { name: 'Seg', vendas: 32, faturamento: 1120 },
            { name: 'Ter', vendas: 28, faturamento: 980 },
            { name: 'Qua', vendas: 45, faturamento: 1575 },
            { name: 'Qui', vendas: 38, faturamento: 1330 },
            { name: 'Sex', vendas: 62, faturamento: 2170 },
            { name: 'Sáb', vendas: 72, faturamento: 2520 },
            { name: 'Dom', vendas: 47, faturamento: 1645 },
        ],
        videos: [
            { id: 1, title: "Review técnico COMPLETO", thumbnail: "https://placehold.co/120x80/8b5cf6/white?text=JR+1", sales: 980, likes: "24.2K", views: "580K", conversion: 4.2, trending: true, creator: "@joaoreviews" },
            { id: 2, title: "Vale a pena em 2024?", thumbnail: "https://placehold.co/120x80/8b5cf6/white?text=JR+2", sales: 720, likes: "18.5K", views: "420K", conversion: 3.6, trending: false, creator: "@joaoreviews" },
            { id: 3, title: "Unboxing e primeiras impressões", thumbnail: "https://placehold.co/120x80/8b5cf6/white?text=JR+3", sales: 540, likes: "9.6K", views: "280K", conversion: 3.2, trending: false, creator: "@joaoreviews" },
        ]
    },
    anabeleza: {
        name: '@anabeleza',
        avatar: "https://placehold.co/48/ec4899/white?text=AB",
        followers: "650K",
        totalSales: 289,
        totalLikes: '42.8K',
        totalViews: '980K',
        conversion: 3.5,
        roi: 380,
        investimento: 2200,
        retorno: 10560,
        salesChange: '+10.2%',
        likesChange: '+7.5%',
        viewsChange: '+12.8%',
        conversionChange: '-0.2%',
        badge: null,
        chartData: [
            { name: 'Seg', vendas: 28, faturamento: 980 },
            { name: 'Ter', vendas: 22, faturamento: 770 },
            { name: 'Qua', vendas: 42, faturamento: 1470 },
            { name: 'Qui', vendas: 35, faturamento: 1225 },
            { name: 'Sex', vendas: 48, faturamento: 1680 },
            { name: 'Sáb', vendas: 68, faturamento: 2380 },
            { name: 'Dom', vendas: 46, faturamento: 1610 },
        ],
        videos: [
            { id: 1, title: "Tutorial de maquiagem viral", thumbnail: "https://placehold.co/120x80/ec4899/white?text=AB+1", sales: 680, likes: "18.2K", views: "380K", conversion: 3.8, trending: true, creator: "@anabeleza" },
            { id: 2, title: "Favoritos do mês", thumbnail: "https://placehold.co/120x80/ec4899/white?text=AB+2", sales: 420, likes: "12.8K", views: "290K", conversion: 3.2, trending: false, creator: "@anabeleza" },
            { id: 3, title: "Dupes que funcionam", thumbnail: "https://placehold.co/120x80/ec4899/white?text=AB+3", sales: 380, likes: "11.8K", views: "210K", conversion: 3.0, trending: false, creator: "@anabeleza" },
        ]
    },
    influenciadora_top: {
        name: '@influenciadora_top',
        avatar: "https://placehold.co/48/3b82f6/white?text=IT",
        followers: "1.5M",
        totalSales: 0, // Will be updated by real data
        totalLikes: '98.5K',
        totalViews: '2.1M',
        conversion: 4.5,
        roi: 0,
        investimento: 0,
        retorno: 0,
        salesChange: '+12.1%',
        likesChange: '+9.1%',
        viewsChange: '+15.4%',
        conversionChange: '+0.5%',
        badge: "Top Seller",
        chartData: [],
        videos: [
            { id: 1, title: "Super Live de Lançamento", thumbnail: "https://placehold.co/120x80/3b82f6/white?text=LIVE", sales: 0, likes: "12K", views: "50K", conversion: 5.2, trending: true, creator: "@influenciadora_top" }
        ]
    },
    vendedor_tiktok: {
        name: '@vendedor_tiktok',
        avatar: "https://placehold.co/48/8b5cf6/white?text=VT",
        followers: "800K",
        totalSales: 0,
        totalLikes: '45.2K',
        totalViews: '900K',
        conversion: 3.2,
        roi: 0,
        investimento: 0,
        retorno: 0,
        salesChange: '+5.5%',
        likesChange: '+3.8%',
        viewsChange: '+8.2%',
        conversionChange: '+0.1%',
        badge: "Rising Star",
        chartData: [],
        videos: []
    },
    beleza_viral: {
        name: '@beleza_viral',
        avatar: "https://placehold.co/48/ec4899/white?text=BV",
        followers: "600K",
        totalSales: 0,
        totalLikes: '32.1K',
        totalViews: '750K',
        conversion: 2.8,
        roi: 0,
        investimento: 0,
        retorno: 0,
        salesChange: '+8.2%',
        likesChange: '+6.1%',
        viewsChange: '+11.5%',
        conversionChange: '-0.1%',
        badge: null,
        chartData: [],
        videos: []
    }
};

const creatorsList = [
    { id: 'all', name: 'Todos os Creators', avatar: null },
    { id: 'influenciadora_top', name: '@influenciadora_top', avatar: "https://placehold.co/32/3b82f6/white?text=IT", badge: "Top Seller" },
    { id: 'vendedor_tiktok', name: '@vendedor_tiktok', avatar: "https://placehold.co/32/8b5cf6/white?text=VT", badge: "Rising Star" },
    { id: 'beleza_viral', name: '@beleza_viral', avatar: "https://placehold.co/32/ec4899/white?text=BV", badge: null },
];

const dateFilters = [
    { id: 'last_month', label: 'Mês passado' },
    { id: 'current_month', label: 'Mês atual' },
    { id: 'last_week', label: 'Semana passada' },
    { id: 'current_week', label: 'Semana atual' },
    { id: 'today', label: 'Hoje' },
];

// --- COMPONENTS ---

interface SidebarItemProps {
    icon: React.ElementType;
    label: string;
    active?: boolean;
    onClick?: () => void;
}

const SidebarItem = ({ icon: Icon, label, active = false, onClick }: SidebarItemProps) => (
    <div
        onClick={onClick}
        className={cn(
            "flex items-center gap-3 px-4 py-3 text-sm font-medium transition-colors cursor-pointer rounded-r-full mr-4",
            active
                ? "bg-blue-50 text-blue-600 border-l-4 border-blue-600"
                : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
        )}
    >
        <Icon className="w-5 h-5" />
        <span>{label}</span>
    </div>
);

const KPICard = ({ title, value, icon: Icon, change, changeType }: {
    title: string,
    value: string | number,
    icon: React.ElementType,
    change?: string,
    changeType?: 'up' | 'down'
}) => (
    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
        <div className="flex justify-between items-start mb-3">
            <div className="p-2 bg-blue-50 rounded-lg">
                <Icon className="w-5 h-5 text-blue-600" />
            </div>
            {change && (
                <div className={cn(
                    "flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full",
                    changeType === 'up' ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                )}>
                    {changeType === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {change}
                </div>
            )}
        </div>
        <div className="text-2xl font-bold text-gray-900 mb-1">{value}</div>
        <div className="text-xs text-gray-500">{title}</div>
    </div>
);

const DateFilterButton = ({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) => (
    <button
        onClick={onClick}
        className={cn(
            "px-4 py-1.5 text-xs font-medium rounded-full border transition-colors",
            active
                ? "bg-orange-500 text-white border-orange-500"
                : "bg-white text-orange-500 border-orange-500 hover:bg-orange-50"
        )}
    >
        {label}
    </button>
);

interface TikTokShopManagerProps {
    onNavigate?: (page: string) => void;
}

const TikTokShopManager: React.FC<TikTokShopManagerProps> = ({ onNavigate }) => {
    const [selectedCreator, setSelectedCreator] = useState<string>('all');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDateFilter, setSelectedDateFilter] = useState('current_month');

    // Real Data State
    const [realOrders, setRealOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [dataSource, setDataSource] = useState<'supabase' | 'mock'>('supabase');

    useEffect(() => {
        const loadData = async () => {
            try {
                console.log('🔄 Loading TikTok Shop data...');

                // Try Supabase first
                const supabaseOrders = await tiktokSupabaseService.fetchOrders();

                if (supabaseOrders && supabaseOrders.length > 0) {
                    console.log(`✅ Loaded ${supabaseOrders.length} orders from Supabase`);

                    // Transform Supabase orders to match expected format
                    const transformedOrders = supabaseOrders.map((order: any) => ({
                        order_id: order.order_id,
                        order_status: order.order_status,
                        create_time: order.create_time,
                        update_time: order.update_time,
                        payment_info: {
                            currency: order.currency,
                            total_amount: order.total_amount?.toString() || '0',
                            sub_total: order.sub_total?.toString() || '0',
                            shipping_fee: order.shipping_fee?.toString() || '0',
                            taxes: order.taxes?.toString() || '0',
                        },
                        line_items: [{
                            product_name: order.product_name,
                            quantity: order.quantity,
                            sale_price: order.sale_price?.toString() || '0',
                            sku_id: order.sku_id,
                            traffic_source: {
                                author_username: order.creator_username,
                                author_id: order.creator_id,
                                source_type: order.source_type,
                                is_affiliate_order: order.is_affiliate_order,
                                campaign_id: order.campaign_id,
                            }
                        }]
                    }));

                    setRealOrders(transformedOrders);
                    setDataSource('supabase');
                } else {
                    // Fallback to mock API
                    console.log('⚠️ No data in Supabase, fetching from mock API...');
                    const mockOrders = await tiktokService.fetchOrders();

                    if (mockOrders && mockOrders.length > 0) {
                        console.log(`📡 Loaded ${mockOrders.length} orders from mock API`);

                        // Save to Supabase for future use
                        const transformedForSupabase = mockOrders.map(order =>
                            tiktokSupabaseService.transformOrderForSupabase(order)
                        );

                        const savedCount = await tiktokSupabaseService.saveOrders(transformedForSupabase);
                        console.log(`💾 Auto-saved ${savedCount} orders to Supabase`);

                        setRealOrders(mockOrders);
                        setDataSource('mock');
                    }
                }
            } catch (error) {
                console.error("❌ Failed to load TikTok data", error);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    // --- DATA PROCESSING (REAL API) ---
    const processedStats = useMemo(() => {
        const stats = {
            all: {
                totalSales: 0,
                retorno: 0,
                chartData: [] as any[],
                creators: {} as Record<string, { totalSales: number, retorno: number }>
            }
        };

        // Initialize from static list keys to ensure consistency
        creatorsList.forEach(c => {
            if (c.id !== 'all') {
                // @ts-ignore
                stats.all.creators[c.id] = { totalSales: 0, retorno: 0 };
                // @ts-ignore
                stats[c.id] = {
                    totalSales: 0,
                    retorno: 0,
                    chartData: [] as any[]
                };
            }
        });

        // Grouping Data
        const globalDaily: Record<string, { sales: number, faturamento: number }> = {};
        const creatorDaily: Record<string, Record<string, { sales: number, faturamento: number }>> = {};

        realOrders.forEach((order: any) => {
            const amount = parseFloat(order.payment_info.total_amount);
            const date = new Date(order.create_time * 1000);
            const weekDay = date.toLocaleDateString('pt-BR', { weekday: 'short' });
            // Sortable key could be date, but UI uses Weekday name. For correct sorting in chart we might need more logic
            // But for now matching existing format:
            const dayKey = weekDay.charAt(0).toUpperCase() + weekDay.slice(1);

            // 1. Global Stats
            stats.all.totalSales += 1;
            stats.all.retorno += amount;

            if (!globalDaily[dayKey]) globalDaily[dayKey] = { sales: 0, faturamento: 0 };
            globalDaily[dayKey].sales += 1;
            globalDaily[dayKey].faturamento += amount;

            // 2. Attribution
            const lineItem = order.line_items?.[0];
            if (lineItem?.traffic_source) {
                const author = lineItem.traffic_source.author_username;
                let creatorKey = Object.keys(creatorsData).find(k => k !== 'all' && creatorsData[k as keyof typeof creatorsData].name === author);

                // Fallback matching
                if (!creatorKey) {
                    const cleanSlug = author.startsWith('@') ? author.substring(1).toLowerCase() : author.toLowerCase();
                    const validKeys = ['influenciadora_top', 'vendedor_tiktok', 'beleza_viral'];
                    if (validKeys.some(k => cleanSlug.includes(k) || k.includes(cleanSlug))) {
                        creatorKey = validKeys.find(k => cleanSlug.includes(k) || k.includes(cleanSlug));
                    }
                }

                if (creatorKey) {
                    const keyStr = creatorKey as string;
                    // Ensure init
                    // @ts-ignore
                    if (!stats[keyStr]) stats[keyStr] = { totalSales: 0, retorno: 0, chartData: [] };

                    // Update Creator Total
                    // @ts-ignore
                    stats[keyStr].totalSales += 1;
                    // @ts-ignore
                    stats[keyStr].retorno += amount;

                    // Update Global Creator Breakdown
                    // @ts-ignore
                    if (stats.all.creators[keyStr]) {
                        // @ts-ignore
                        stats.all.creators[keyStr].totalSales += 1;
                        // @ts-ignore
                        stats.all.creators[keyStr].retorno += amount;
                    }

                    // Update Creator Daily Chart
                    if (!creatorDaily[keyStr]) creatorDaily[keyStr] = {};
                    if (!creatorDaily[keyStr][dayKey]) creatorDaily[keyStr][dayKey] = { sales: 0, faturamento: 0 };
                    creatorDaily[keyStr][dayKey].sales += 1;
                    creatorDaily[keyStr][dayKey].faturamento += amount;
                }
            }
        });

        // Helper to format chart data array
        const formatChartData = (dailyMap: Record<string, { sales: number, faturamento: number }>) => {
            // Define order for sorting (optional, depending on requirements, here just converting to array)
            // Ideally we sort by date, but since keys are Mon/Tue, we might just return list. 
            // The existing mock was sorted Mon->Sun. The random 30-day history might result in mixed days.
            // For robust display, we might want to just show the last 7 entries or group all.
            // Simplified:
            return Object.entries(dailyMap).map(([name, data]) => ({
                name: name.split('-')[0],
                vendas: data.sales,
                faturamento: data.faturamento
            }));
        };

        stats.all.chartData = formatChartData(globalDaily);

        Object.keys(creatorDaily).forEach(cKey => {
            // @ts-ignore
            if (stats[cKey]) {
                // @ts-ignore
                stats[cKey].chartData = formatChartData(creatorDaily[cKey]);
            }
        });

        return stats;
    }, [realOrders]);

    // Get current creator data
    const currentData = useMemo(() => {
        const baseStaticData = creatorsData[selectedCreator as keyof typeof creatorsData] || creatorsData.all;
        // @ts-ignore
        const computedStats = processedStats[selectedCreator] || processedStats.all;

        // If 'all', use global stats directly. If creator, use creator stats.
        // We override the static metrics with computed ones.
        return {
            ...baseStaticData,
            totalSales: computedStats.totalSales, // Use API data
            retorno: computedStats.retorno, // Use API data
            chartData: computedStats.chartData.length > 0 ? computedStats.chartData : baseStaticData.chartData, // Use API if available
            investimento: computedStats.retorno * 0.1, // Simulated logic
            roi: computedStats.retorno > 0 ? ((computedStats.retorno - (computedStats.retorno * 0.1)) / (computedStats.retorno * 0.1)) * 100 : baseStaticData.roi
        };

    }, [selectedCreator, processedStats]);

    // Filter creators by search query
    const filteredCreators = useMemo(() => {
        if (!searchQuery) return creatorsList;
        return creatorsList.filter(c =>
            c.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    const selectedCreatorInfo = creatorsList.find(c => c.id === selectedCreator);

    // Export report handler
    const handleExportReport = () => {
        const reportData = {
            creator: currentData.name,
            periodo: dateFilters.find(f => f.id === selectedDateFilter)?.label,
            vendas: currentData.totalSales,
            likes: currentData.totalLikes,
            views: currentData.totalViews,
            conversao: currentData.conversion,
            roi: currentData.roi,
            investimento: currentData.investimento,
            retorno: currentData.retorno,
            videos: currentData.videos
        };

        // Create JSON download
        const dataStr = JSON.stringify(reportData, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
        const exportFileDefaultName = `relatorio_${selectedCreator}_${selectedDateFilter}.json`;

        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    };

    return (
        <div className="flex min-h-screen bg-gray-50 font-sans">
            {/* Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-100 flex-shrink-0 fixed h-full z-10 hidden md:block">
                <div className="p-6">
                    <div className="flex items-center gap-2 mb-8 text-red-500 font-bold text-xl">
                        <div className="w-8 h-8 relative">
                            <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                                <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" />
                            </svg>
                        </div>
                    </div>
                </div>

                <nav className="space-y-1">
                    <SidebarItem icon={LayoutDashboard} label="Visão geral" onClick={() => onNavigate?.('dashboard')} />
                    <SidebarItem icon={ShoppingCart} label="TikTok Shop" active />
                    <SidebarItem icon={Users} label="Minha comunidade" />
                    <SidebarItem icon={Megaphone} label="Campanhas" />
                    <SidebarItem icon={Radio} label="Social Listening" />
                    <SidebarItem icon={Target} label="Trackings" />
                    <SidebarItem icon={Gift} label="Seeding" />
                    <SidebarItem icon={CreditCard} label="Financeiro" />
                    <SidebarItem icon={Bell} label="Notificações Push" />
                </nav>

                <div className="absolute bottom-8 w-full px-6">
                    <div className="flex items-center gap-3 text-gray-500 text-sm cursor-pointer hover:text-gray-900">
                        <Settings className="w-5 h-5" />
                        <span>Configurações</span>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-0 md:ml-64 p-8 overflow-y-auto">
                {/* Header */}
                <header className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Gerenciador TikTok Shop</h1>
                        <p className="text-sm text-gray-500 mt-1">Acompanhe o desempenho dos seus vídeos e creators</p>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Export Button */}
                        <button
                            onClick={handleExportReport}
                            className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors text-sm font-medium"
                        >
                            <Download className="w-4 h-4" />
                            Exportar Relatório
                        </button>

                        {/* Help */}
                        <div className="flex items-center gap-2 text-blue-600 text-sm font-medium cursor-pointer">
                            <HelpCircle className="w-4 h-4" />
                            <span className="hidden sm:inline">Ajuda</span>
                        </div>
                    </div>
                </header>

                {/* Filters Row */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
                    {/* Creator Filter */}
                    <div className="relative">
                        <button
                            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            className={cn(
                                "flex items-center gap-3 px-4 py-2.5 rounded-xl border transition-all min-w-[200px]",
                                selectedCreator !== 'all'
                                    ? "bg-blue-50 border-blue-200 text-blue-700"
                                    : "bg-white border-gray-200 text-gray-700 hover:border-gray-300"
                            )}
                        >
                            <Filter className="w-4 h-4" />
                            {selectedCreatorInfo?.avatar && (
                                <img src={selectedCreatorInfo.avatar} alt="" className="w-6 h-6 rounded-full" />
                            )}
                            <span className="font-medium">{selectedCreatorInfo?.name || 'Filtrar Creator'}</span>
                            {selectedCreator !== 'all' && (
                                <button
                                    onClick={(e) => { e.stopPropagation(); setSelectedCreator('all'); }}
                                    className="ml-1 p-0.5 hover:bg-blue-100 rounded"
                                >
                                    <X className="w-3 h-3" />
                                </button>
                            )}
                            <ChevronDown className={cn("w-4 h-4 transition-transform ml-auto", isDropdownOpen && "rotate-180")} />
                        </button>

                        {isDropdownOpen && (
                            <div className="absolute left-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                                {/* Search Input */}
                                <div className="px-3 pb-2">
                                    <div className="relative">
                                        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                                        <input
                                            type="text"
                                            placeholder="Buscar creator..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                        />
                                    </div>
                                </div>

                                <div className="border-t border-gray-100 pt-2">
                                    <div className="px-3 py-1 text-xs font-medium text-gray-400 uppercase">Selecionar Creator</div>
                                    {filteredCreators.map((creator) => (
                                        <button
                                            key={creator.id}
                                            onClick={() => { setSelectedCreator(creator.id); setIsDropdownOpen(false); setSearchQuery(''); }}
                                            className={cn(
                                                "w-full flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 transition-colors",
                                                selectedCreator === creator.id && "bg-blue-50"
                                            )}
                                        >
                                            {creator.avatar ? (
                                                <img src={creator.avatar} alt="" className="w-8 h-8 rounded-full" />
                                            ) : (
                                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                                                    <Users className="w-4 h-4 text-gray-400" />
                                                </div>
                                            )}
                                            <div className="flex-1 text-left">
                                                <div className="font-medium text-gray-900 text-sm">{creator.name}</div>
                                                {creator.badge && (
                                                    <span className={cn(
                                                        "text-[10px] font-medium px-1.5 py-0.5 rounded-full",
                                                        creator.badge === "Top Seller" ? "bg-yellow-100 text-yellow-700" : "bg-purple-100 text-purple-700"
                                                    )}>
                                                        {creator.badge}
                                                    </span>
                                                )}
                                            </div>
                                            {selectedCreator === creator.id && (
                                                <div className="w-2 h-2 rounded-full bg-blue-600" />
                                            )}
                                        </button>
                                    ))}
                                    {filteredCreators.length === 0 && (
                                        <div className="px-3 py-4 text-sm text-gray-500 text-center">
                                            Nenhum creator encontrado
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Date Filters */}
                    <div className="flex items-center gap-2 flex-wrap">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        {dateFilters.map((filter) => (
                            <DateFilterButton
                                key={filter.id}
                                label={filter.label}
                                active={selectedDateFilter === filter.id}
                                onClick={() => setSelectedDateFilter(filter.id)}
                            />
                        ))}
                    </div>
                </div>

                {/* Selected Creator Banner */}
                {selectedCreator !== 'all' && (
                    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-xl p-5 mb-6 text-white">
                        <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                            <img
                                src={(currentData as typeof creatorsData.mariasilveira).avatar}
                                alt=""
                                className="w-16 h-16 rounded-full ring-4 ring-white/20"
                            />
                            <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                    <h2 className="text-xl font-bold">{currentData.name}</h2>
                                    {(currentData as typeof creatorsData.mariasilveira).badge && (
                                        <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-white/20">
                                            {(currentData as typeof creatorsData.mariasilveira).badge}
                                        </span>
                                    )}
                                </div>
                                <p className="text-blue-100 text-sm">{(currentData as typeof creatorsData.mariasilveira).followers} seguidores</p>
                            </div>
                            <div className="grid grid-cols-3 gap-6 text-center">
                                <div>
                                    <div className="text-2xl font-bold">{currentData.roi}%</div>
                                    <div className="text-blue-200 text-xs">ROI</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold">R$ {currentData.investimento.toLocaleString()}</div>
                                    <div className="text-blue-200 text-xs">Investimento</div>
                                </div>
                                <div>
                                    <div className="text-2xl font-bold">R$ {currentData.retorno.toLocaleString()}</div>
                                    <div className="text-blue-200 text-xs">Retorno</div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* KPI Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <KPICard
                        title="Vendas Totais"
                        value={currentData.totalSales.toLocaleString()}
                        icon={ShoppingCart}
                        change={currentData.salesChange}
                        changeType={currentData.salesChange.startsWith('+') ? 'up' : 'down'}
                    />
                    <KPICard
                        title="Total de Likes"
                        value={currentData.totalLikes}
                        icon={Heart}
                        change={currentData.likesChange}
                        changeType={currentData.likesChange.startsWith('+') ? 'up' : 'down'}
                    />
                    <KPICard
                        title="Visualizações"
                        value={currentData.totalViews}
                        icon={Eye}
                        change={currentData.viewsChange}
                        changeType={currentData.viewsChange.startsWith('+') ? 'up' : 'down'}
                    />
                    <KPICard
                        title="Taxa de Conversão"
                        value={`${currentData.conversion}%`}
                        icon={TrendingUp}
                        change={currentData.conversionChange}
                        changeType={currentData.conversionChange.startsWith('+') ? 'up' : 'down'}
                    />
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                    {/* Sales Chart */}
                    <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <ShoppingCart className="w-5 h-5 text-blue-600" />
                            Vendas por Dia
                        </h2>
                        <div className="h-[240px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={currentData.chartData}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Bar dataKey="vendas" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Faturamento Chart */}
                    <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-green-600" />
                            Evolução do Faturamento
                        </h2>
                        <div className="h-[240px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={currentData.chartData}>
                                    <defs>
                                        <linearGradient id="colorFaturamento" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} tickFormatter={(v) => `R$${v}`} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                        formatter={(value: number) => [`R$ ${value.toLocaleString()}`, 'Faturamento']}
                                    />
                                    <Area type="monotone" dataKey="faturamento" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorFaturamento)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>

                {/* Bottom Row */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Top Videos */}
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                <Play className="w-5 h-5 text-blue-600" />
                                Vídeos Virais
                            </h2>
                            <span className="text-xs text-gray-500">{dateFilters.find(f => f.id === selectedDateFilter)?.label}</span>
                        </div>
                        <div className="p-4 space-y-3 max-h-[400px] overflow-y-auto">
                            {currentData.videos.map((video, index) => (
                                <div key={video.id} className="group flex gap-4 items-center p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer">
                                    <div className="relative">
                                        <img src={video.thumbnail} alt={video.title} className="w-20 h-14 rounded-lg object-cover" />
                                        <div className="absolute -top-2 -left-2 w-6 h-6 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                                            {index + 1}
                                        </div>
                                        {video.trending && (
                                            <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center">
                                                <TrendingUp className="w-3 h-3 text-white" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-medium text-gray-900 text-sm truncate">{video.title}</h3>
                                        <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                                            <span className="flex items-center gap-1"><ShoppingCart className="w-3 h-3" />{video.sales}</span>
                                            <span className="flex items-center gap-1"><Heart className="w-3 h-3" />{video.likes}</span>
                                            <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{video.views}</span>
                                        </div>
                                        {selectedCreator === 'all' && (
                                            <div className="text-xs text-blue-600 mt-1">{video.creator}</div>
                                        )}
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-semibold text-green-600">{video.conversion}%</div>
                                        <div className="text-xs text-gray-400">conv.</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ROI Panel or Creators Ranking */}
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
                        <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                <Star className="w-5 h-5 text-yellow-500" />
                                {selectedCreator !== 'all' ? 'Análise de ROI' : 'Ranking de Creators'}
                            </h2>
                            <span className="text-xs text-gray-500">{selectedCreator !== 'all' ? 'Detalhado' : 'Por ROI'}</span>
                        </div>
                        <div className="p-4">
                            {selectedCreator !== 'all' ? (
                                <div className="space-y-4">
                                    {/* ROI Summary */}
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-green-50 rounded-xl text-center">
                                            <div className="text-3xl font-bold text-green-600">{currentData.roi}%</div>
                                            <div className="text-sm text-green-700 mt-1">ROI Total</div>
                                        </div>
                                        <div className="p-4 bg-blue-50 rounded-xl text-center">
                                            <div className="text-3xl font-bold text-blue-600">{currentData.conversion}%</div>
                                            <div className="text-sm text-blue-700 mt-1">Conversão Média</div>
                                        </div>
                                    </div>

                                    {/* Financial Details */}
                                    <div className="p-4 bg-gray-50 rounded-xl">
                                        <h3 className="text-sm font-medium text-gray-700 mb-3">Resumo Financeiro</h3>
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-600">Investimento Total</span>
                                                <span className="font-medium">R$ {currentData.investimento.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between text-sm">
                                                <span className="text-gray-600">Retorno Obtido</span>
                                                <span className="font-medium text-green-600">R$ {currentData.retorno.toLocaleString()}</span>
                                            </div>
                                            <div className="flex justify-between text-sm border-t pt-2">
                                                <span className="text-gray-600 font-medium">Lucro Líquido</span>
                                                <span className="font-bold text-green-600">R$ {(currentData.retorno - currentData.investimento).toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Performance Summary */}
                                    <div className="p-4 bg-purple-50 rounded-xl">
                                        <h3 className="text-sm font-medium text-purple-700 mb-3">Performance</h3>
                                        <div className="grid grid-cols-3 gap-4 text-center">
                                            <div>
                                                <div className="text-xl font-bold text-purple-600">{currentData.videos.length}</div>
                                                <div className="text-xs text-purple-600">Vídeos</div>
                                            </div>
                                            <div>
                                                <div className="text-xl font-bold text-purple-600">{currentData.totalSales}</div>
                                                <div className="text-xs text-purple-600">Vendas</div>
                                            </div>
                                            <div>
                                                <div className="text-xl font-bold text-purple-600">{currentData.totalViews}</div>
                                                <div className="text-xs text-purple-600">Views</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-3">
                                    {creatorsList.filter(c => c.id !== 'all').sort((a, b) => {
                                        // @ts-ignore
                                        const statA = processedStats[a.id];
                                        // @ts-ignore
                                        const statB = processedStats[b.id];

                                        const roiA = statA.retorno > 0 ? ((statA.retorno - (statA.retorno * 0.1)) / (statA.retorno * 0.1)) * 100 : 0;
                                        const roiB = statB.retorno > 0 ? ((statB.retorno - (statB.retorno * 0.1)) / (statB.retorno * 0.1)) * 100 : 0;

                                        return roiB - roiA;
                                    }).map((creator, index) => {
                                        // @ts-ignore
                                        const stat = processedStats[creator.id];
                                        const roi = stat.retorno > 0 ? ((stat.retorno - (stat.retorno * 0.1)) / (stat.retorno * 0.1)) * 100 : 0;

                                        return (
                                            <div
                                                key={creator.id}
                                                onClick={() => setSelectedCreator(creator.id)}
                                                className="group flex gap-4 items-center p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
                                            >
                                                <div className="relative">
                                                    <img src={creator.avatar!} alt={creator.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-gray-100" />
                                                    <div className={cn(
                                                        "absolute -bottom-1 -right-1 w-5 h-5 text-white text-[10px] font-bold rounded-full flex items-center justify-center",
                                                        index === 0 ? "bg-yellow-500" : index === 1 ? "bg-gray-400" : index === 2 ? "bg-orange-400" : "bg-blue-600"
                                                    )}>
                                                        {index + 1}
                                                    </div>
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2">
                                                        <h3 className="font-medium text-gray-900 text-sm">{creator.name}</h3>
                                                        {creator.badge && (
                                                            <span className={cn(
                                                                "text-[10px] font-medium px-2 py-0.5 rounded-full",
                                                                creator.badge === "Top Seller" ? "bg-yellow-100 text-yellow-700" : "bg-purple-100 text-purple-700"
                                                            )}>
                                                                {creator.badge}
                                                            </span>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center gap-3 mt-1 text-xs text-gray-500">
                                                        <span>{stat.totalSales} vendas</span>
                                                        <span>•</span>
                                                        <span>R$ {stat.retorno.toLocaleString()} retorno</span>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-lg font-bold text-green-600">{roi.toFixed(0)}%</div>
                                                    <div className="text-xs text-gray-400">ROI</div>
                                                </div>
                                                <MoreHorizontal className="w-5 h-5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default TikTokShopManager;
