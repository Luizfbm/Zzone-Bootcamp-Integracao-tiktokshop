import React, { useState, useEffect } from 'react';
import {
    Plus,
    Gift,
    Package,
    Send,
    CheckCircle,
    Clock,
    Users,
    TrendingUp,
    MoreHorizontal
} from 'lucide-react';
import Sidebar from './Sidebar';
import { cn } from '../lib/utils';
import { supabase } from '../lib/supabase';

interface Creator {
    name: string;
    handle: string;
}

interface Seeding {
    id: string;
    product_name: string;
    creator_id: string;
    status: string;
    sent_date: string;
    tracking_code: string;
    feedback: string;
    creators?: Creator; // Joined data
}

const getStatusConfig = (status: string) => {
    switch (status) {
        case 'delivered': return { label: 'Entregue', color: 'bg-green-100 text-green-700', icon: CheckCircle };
        case 'in_transit': return { label: 'Em Trânsito', color: 'bg-blue-100 text-blue-700', icon: Send };
        case 'pending': return { label: 'Pendente', color: 'bg-yellow-100 text-yellow-700', icon: Clock };
        default: return { label: status, color: 'bg-gray-100 text-gray-700', icon: Clock };
    }
};

interface SeedingProps {
    onNavigate: (page: string) => void;
}

const Seeding: React.FC<SeedingProps> = ({ onNavigate }) => {
    const [seedings, setSeedings] = useState<Seeding[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSeedings();
    }, []);

    const fetchSeedings = async () => {
        try {
            const { data, error } = await supabase
                .from('seedings')
                .select('*, creators(name, handle)');

            if (error) throw error;
            if (data) setSeedings(data);
        } catch (error) {
            console.error('Error fetching seedings:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen bg-gray-50 font-sans">
            <Sidebar activePage="seeding" onNavigate={onNavigate} />

            <main className="flex-1 ml-0 md:ml-64 p-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Seeding</h1>
                        <p className="text-sm text-gray-500 mt-1">Gerencie envios de produtos para creators</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm font-medium">
                        <Plus className="w-4 h-4" />
                        Novo Envio
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-8">
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-blue-50 rounded-lg"><Package className="w-5 h-5 text-blue-600" /></div>
                            <span className="text-sm text-gray-500">Total Enviados</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{seedings.length}</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-green-50 rounded-lg"><CheckCircle className="w-5 h-5 text-green-600" /></div>
                            <span className="text-sm text-gray-500">Entregues</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{seedings.filter(s => s.status === 'delivered').length}</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-orange-50 rounded-lg"><Send className="w-5 h-5 text-orange-600" /></div>
                            <span className="text-sm text-gray-500">Em Trânsito</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{seedings.filter(s => s.status === 'in_transit').length}</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-purple-50 rounded-lg"><TrendingUp className="w-5 h-5 text-purple-600" /></div>
                            <span className="text-sm text-gray-500">Taxa de Retorno</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">85%</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-indigo-50 rounded-lg"><Users className="w-5 h-5 text-indigo-600" /></div>
                            <span className="text-sm text-gray-500">Total Afiliados</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">24</div>
                        <div className="text-xs text-gray-400 mt-1">Creators representantes</div>
                    </div>
                </div>

                {/* Seeding List */}
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
                    <div className="p-4 border-b border-gray-100">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                            <Gift className="w-5 h-5 text-purple-600" />
                            Envios Recentes
                        </h2>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-gray-50 border-b border-gray-100">
                                <tr>
                                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Produto</th>
                                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Creator</th>
                                    <th className="text-center px-6 py-4 text-sm font-medium text-gray-500">Status</th>
                                    <th className="text-center px-6 py-4 text-sm font-medium text-gray-500">Data Envio</th>
                                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Rastreio</th>
                                    <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Feedback</th>
                                    <th className="px-6 py-4"></th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan={7} className="text-center py-8">
                                            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                                        </td>
                                    </tr>
                                ) : (
                                    seedings.map((seeding) => {
                                        const statusConfig = getStatusConfig(seeding.status);
                                        const StatusIcon = statusConfig.icon;
                                        // Handle optional creators join
                                        const creatorName = seeding.creators?.handle || 'Unknown';

                                        return (
                                            <tr key={seeding.id} className="border-b border-gray-50 hover:bg-gray-50">
                                                <td className="px-6 py-4 font-medium text-gray-900">{seeding.product_name}</td>
                                                <td className="px-6 py-4 text-blue-600">{creatorName}</td>
                                                <td className="px-6 py-4 text-center">
                                                    <span className={cn("inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full", statusConfig.color)}>
                                                        <StatusIcon className="w-3 h-3" />
                                                        {statusConfig.label}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 text-center text-gray-500">{seeding.sent_date || '-'}</td>
                                                <td className="px-6 py-4 text-sm text-gray-500">{seeding.tracking_code || '-'}</td>
                                                <td className="px-6 py-4 text-sm text-gray-700">{seeding.feedback || '-'}</td>
                                                <td className="px-6 py-4">
                                                    <button className="p-1 hover:bg-gray-200 rounded">
                                                        <MoreHorizontal className="w-5 h-5 text-gray-400" />
                                                    </button>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Seeding;
