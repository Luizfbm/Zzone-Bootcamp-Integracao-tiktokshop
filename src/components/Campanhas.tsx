import React, { useState, useEffect } from 'react';
import {
    Plus,
    Calendar,
    MoreHorizontal,
    Eye,
    Users,
    DollarSign,
    Play,
    Pause,
    CheckCircle,
    Clock,
    TrendingUp,
    Target
} from 'lucide-react';
import Sidebar from './Sidebar';
import { cn } from '../lib/utils';
import { supabase } from '../lib/supabase';

interface Campaign {
    id: string;
    name: string;
    status: string;
    budget: number;
    spent: number;
    creators_count: number;
    reach: string;
    conversions: number;
    start_date: string;
    end_date: string;
}

const getStatusConfig = (status: string) => {
    switch (status) {
        case 'active': return { label: 'Ativa', color: 'bg-green-100 text-green-700', icon: Play };
        case 'scheduled': return { label: 'Agendada', color: 'bg-blue-100 text-blue-700', icon: Clock };
        case 'completed': return { label: 'Concluída', color: 'bg-gray-100 text-gray-700', icon: CheckCircle };
        case 'paused': return { label: 'Pausada', color: 'bg-yellow-100 text-yellow-700', icon: Pause };
        default: return { label: status, color: 'bg-gray-100 text-gray-700', icon: Clock };
    }
};

interface CampanhasProps {
    onNavigate: (page: string) => void;
}

const Campanhas: React.FC<CampanhasProps> = ({ onNavigate }) => {
    const [filterStatus, setFilterStatus] = useState('all');
    const [campaigns, setCampaigns] = useState<Campaign[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCampaigns();
    }, []);

    const fetchCampaigns = async () => {
        try {
            const { data, error } = await supabase
                .from('campaigns')
                .select('*');

            if (error) throw error;
            if (data) setCampaigns(data);
        } catch (error) {
            console.error('Error fetching campaigns:', error);
        } finally {
            setLoading(false);
        }
    };

    const filteredCampanhas = campaigns.filter(c =>
        filterStatus === 'all' || c.status === filterStatus
    );

    const totalBudget = campaigns.reduce((sum, c) => sum + c.budget, 0);
    const totalSpent = campaigns.reduce((sum, c) => sum + c.spent, 0);

    return (
        <div className="flex min-h-screen bg-gray-50 font-sans">
            <Sidebar activePage="campanhas" onNavigate={onNavigate} />

            <main className="flex-1 ml-0 md:ml-64 p-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Campanhas</h1>
                        <p className="text-sm text-gray-500 mt-1">Gerencie suas campanhas de marketing</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm font-medium">
                        <Plus className="w-4 h-4" />
                        Nova Campanha
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-blue-50 rounded-lg">
                                <Target className="w-5 h-5 text-blue-600" />
                            </div>
                            <span className="text-sm text-gray-500">Total Campanhas</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{campaigns.length}</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-green-50 rounded-lg">
                                <Play className="w-5 h-5 text-green-600" />
                            </div>
                            <span className="text-sm text-gray-500">Ativas</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{campaigns.filter(c => c.status === 'active').length}</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-purple-50 rounded-lg">
                                <DollarSign className="w-5 h-5 text-purple-600" />
                            </div>
                            <span className="text-sm text-gray-500">Budget Total</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">R$ {totalBudget.toLocaleString()}</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-orange-50 rounded-lg">
                                <TrendingUp className="w-5 h-5 text-orange-600" />
                            </div>
                            <span className="text-sm text-gray-500">Gasto Total</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">R$ {totalSpent.toLocaleString()}</div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex gap-2 mb-6">
                    {['all', 'active', 'scheduled', 'completed'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilterStatus(status)}
                            className={cn(
                                "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                                filterStatus === status
                                    ? "bg-blue-600 text-white"
                                    : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
                            )}
                        >
                            {status === 'all' ? 'Todas' : status === 'active' ? 'Ativas' : status === 'scheduled' ? 'Agendadas' : 'Concluídas'}
                        </button>
                    ))}
                </div>

                {/* Campaigns List */}
                <div className="space-y-4">
                    {loading ? (
                        <div className="flex justify-center p-8">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                        </div>
                    ) : (
                        filteredCampanhas.map((campanha) => {
                            const statusConfig = getStatusConfig(campanha.status);
                            const StatusIcon = statusConfig.icon;
                            const progressPercent = (campanha.spent / campanha.budget) * 100;

                            return (
                                <div key={campanha.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
                                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-lg font-semibold text-gray-900">{campanha.name}</h3>
                                                <span className={cn("px-2 py-1 text-xs font-medium rounded-full flex items-center gap-1", statusConfig.color)}>
                                                    <StatusIcon className="w-3 h-3" />
                                                    {statusConfig.label}
                                                </span>
                                            </div>
                                            <div className="flex items-center gap-4 text-sm text-gray-500">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="w-4 h-4" />
                                                    {campanha.start_date} - {campanha.end_date}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Users className="w-4 h-4" />
                                                    {campanha.creators_count} creators
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-8">
                                            <div className="text-center">
                                                <div className="text-sm text-gray-500">Alcance</div>
                                                <div className="text-lg font-semibold text-gray-900">{campanha.reach}</div>
                                            </div>
                                            <div className="text-center">
                                                <div className="text-sm text-gray-500">Conversões</div>
                                                <div className="text-lg font-semibold text-green-600">{campanha.conversions}</div>
                                            </div>
                                            <div className="w-48">
                                                <div className="flex justify-between text-sm mb-1">
                                                    <span className="text-gray-500">Budget</span>
                                                    <span className="font-medium">R$ {campanha.spent.toLocaleString()} / R$ {campanha.budget.toLocaleString()}</span>
                                                </div>
                                                <div className="h-2 bg-gray-200 rounded-full">
                                                    <div
                                                        className="h-2 bg-blue-600 rounded-full transition-all"
                                                        style={{ width: `${Math.min(progressPercent, 100)}%` }}
                                                    />
                                                </div>
                                            </div>
                                            <button className="p-2 hover:bg-gray-100 rounded-lg">
                                                <MoreHorizontal className="w-5 h-5 text-gray-400" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })
                    )}
                </div>
            </main>
        </div>
    );
};

export default Campanhas;
