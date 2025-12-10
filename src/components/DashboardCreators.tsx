import React from 'react';
import {
    HelpCircle,
    ChevronDown,
    Info,
    PlusSquare,
    ExternalLink,
    MoreHorizontal
} from 'lucide-react';
import {
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    AreaChart,
    Area
} from 'recharts';
import { cn } from '../lib/utils';
import Sidebar from './Sidebar';

// --- MOCK DATA ---
const mockEarningsData = [
    { name: 'Seg', resultado: 4000 },
    { name: 'Ter', resultado: 3000 },
    { name: 'Qua', resultado: 2000 },
    { name: 'Qui', resultado: 2780 },
    { name: 'Sex', resultado: 1890 },
    { name: 'Sáb', resultado: 2390 },
    { name: 'Dom', resultado: 3490 },
];

const mockTopVideos = [
    { id: 1, title: "Vídeo Viral do TikTok", thumbnail: "https://placehold.co/300x200/png?text=Video+1", sales: "R$ 5.100", views: "1.2M" },
    { id: 2, title: "Review do Produto X", thumbnail: "https://placehold.co/300x200/png?text=Video+2", sales: "R$ 3.200", views: "850K" },
    { id: 3, title: "Unboxing Surpresa", thumbnail: "https://placehold.co/300x200/png?text=Video+3", sales: "R$ 2.800", views: "600K" },
];

// --- COMPONENTS ---

const KPICard = ({ title, value, type = "info" }: { title: string, value: string | number, type?: "info" | "add" | "link" }) => (
    <div className="bg-white p-4 rounded-lg border border-gray-100 shadow-sm flex flex-col justify-between h-24 min-w-[200px]">
        <div className="flex justify-between items-start">
            <span className="text-gray-500 text-xs font-medium">{title}</span>
            {type === "info" && <Info className="w-4 h-4 text-gray-300" />}
            {type === "add" && <PlusSquare className="w-4 h-4 text-orange-400" />}
            {type === "link" && <ExternalLink className="w-4 h-4 text-orange-400" />}
        </div>
        <div className="text-2xl font-bold text-blue-600 mt-2">
            {value}
        </div>
    </div>
);

const DateFilterButton = ({ label, active = false }: { label: string, active?: boolean }) => (
    <button className={cn(
        "px-4 py-1.5 text-xs font-medium rounded-full border transition-colors",
        active
            ? "bg-orange-500 text-white border-orange-500"
            : "bg-white text-orange-500 border-orange-500 hover:bg-orange-50"
    )}>
        {label}
    </button>
);

interface DashboardCreatorsProps {
    onNavigate?: (page: string) => void;
}

const DashboardCreators: React.FC<DashboardCreatorsProps> = ({ onNavigate }) => {
    return (
        <div className="flex min-h-screen bg-gray-50 font-sans">
            <Sidebar activePage="dashboard" onNavigate={onNavigate || (() => { })} />

            {/* Main Content */}
            <main className="flex-1 ml-0 md:ml-64 p-8 overflow-y-auto">
                {/* Header */}
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard de Creators</h1>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-blue-600 text-sm font-medium cursor-pointer">
                            <HelpCircle className="w-4 h-4" />
                            <span>Central de Ajuda</span>
                        </div>
                    </div>
                </header>

                {/* KPI Cards */}
                <div className="flex gap-4 overflow-x-auto pb-4 mb-6">
                    <KPICard title="Creators monitorados" value={36} type="info" />
                    <KPICard title="Creators da comunidade" value={142} type="info" />
                    <KPICard title="Creators pendentes" value={5} type="add" />
                    <KPICard title="Seguidores totais" value="24.8M" type="info" />
                    <KPICard title="Trackings ativos" value={18} type="link" />
                </div>

                {/* Toggle and Filters */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                    <div className="bg-white rounded-full p-1 border border-gray-200 shadow-sm inline-flex">
                        <button className="px-4 py-1.5 text-xs font-medium bg-orange-500 text-white rounded-full transition-colors">Vendas</button>
                        <button className="px-4 py-1.5 text-xs font-medium text-gray-500 rounded-full hover:bg-gray-100 transition-colors">Conteúdos</button>
                    </div>
                    <div className="flex gap-2 flex-wrap">
                        <DateFilterButton label="Mês passado" />
                        <DateFilterButton label="Mês atual" active />
                        <DateFilterButton label="Semana passada" />
                        <DateFilterButton label="Semana atual" />
                        <DateFilterButton label="Hoje" />
                    </div>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Chart Area */}
                    <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-semibold text-gray-900">Evolução dos resultados</h2>
                            <button className="text-gray-400 hover:text-gray-600">
                                <ChevronDown className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={mockEarningsData}>
                                    <defs>
                                        <linearGradient id="colorResultado" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                    <Tooltip contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                                    <Area type="monotone" dataKey="resultado" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorResultado)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    {/* Top Videos */}
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
                        <div className="p-4 border-b border-gray-100">
                            <h2 className="text-lg font-semibold text-gray-900">Vídeos Vencedores</h2>
                        </div>
                        <div className="p-4 space-y-4">
                            {mockTopVideos.map((video, index) => (
                                <div key={video.id} className="group flex gap-3 items-center cursor-pointer hover:bg-gray-50 p-2 rounded-lg -mx-2 transition-colors">
                                    <div className="relative">
                                        <img
                                            src={video.thumbnail}
                                            alt={video.title}
                                            className="w-16 h-12 rounded-lg object-cover"
                                        />
                                        <div className="absolute -top-2 -left-2 w-5 h-5 bg-orange-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                                            {index + 1}
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="font-medium text-sm text-gray-900 truncate">{video.title}</h3>
                                        <div className="flex items-center gap-3 text-xs text-gray-500">
                                            <span>{video.sales}</span>
                                            <span>•</span>
                                            <span>{video.views} views</span>
                                        </div>
                                    </div>
                                    <button className="p-1 hover:bg-gray-200 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                                        <MoreHorizontal className="w-4 h-4 text-gray-400" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default DashboardCreators;
