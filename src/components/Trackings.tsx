import React, { useState, useEffect } from 'react';
import {
    Plus,
    Target,
    Eye,
    TrendingUp,
    MoreHorizontal,
    ExternalLink,
    Clock,
    CheckCircle,
    AlertCircle
} from 'lucide-react';
import Sidebar from './Sidebar';
import { cn } from '../lib/utils';
import { supabase } from '../lib/supabase';

interface Creator {
    name: string;
    handle: string;
}

interface Tracking {
    id: string;
    video_title: string;
    link_url: string;
    views: string;
    clicks: number;
    conversions: number;
    status: string;
    last_update: string;
    creators?: Creator;
}

interface TrackingsProps {
    onNavigate: (page: string) => void;
}

const Trackings: React.FC<TrackingsProps> = ({ onNavigate }) => {
    const [trackings, setTrackings] = useState<Tracking[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTrackings();
    }, []);

    const fetchTrackings = async () => {
        try {
            const { data, error } = await supabase
                .from('trackings')
                .select('*, creators(name, handle)');

            if (error) throw error;
            if (data) setTrackings(data);
        } catch (error) {
            console.error('Error fetching trackings:', error);
        } finally {
            setLoading(false);
        }
    };

    const activeTrackings = trackings.filter(t => t.status === 'active').length;
    // Helper to parse '1.2M' or '890K' to numbers
    const parseViews = (viewsStr: string) => {
        if (!viewsStr) return 0;
        const multiplier = viewsStr.includes('M') ? 1000000 : viewsStr.includes('K') ? 1000 : 1;
        return parseFloat(viewsStr.replace(/[KM]/g, '')) * multiplier;
    };

    const totalViews = trackings.reduce((sum, t) => sum + parseViews(t.views), 0);
    const totalConversions = trackings.reduce((sum, t) => sum + t.conversions, 0);

    return (
        <div className="flex min-h-screen bg-gray-50 font-sans">
            <Sidebar activePage="trackings" onNavigate={onNavigate} />

            <main className="flex-1 ml-0 md:ml-64 p-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Trackings</h1>
                        <p className="text-sm text-gray-500 mt-1">Monitore links e conversões dos creators</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm font-medium">
                        <Plus className="w-4 h-4" />
                        Novo Tracking
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-blue-50 rounded-lg">
                                <Target className="w-5 h-5 text-blue-600" />
                            </div>
                            <span className="text-sm text-gray-500">Trackings Ativos</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{activeTrackings}</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-purple-50 rounded-lg">
                                <Eye className="w-5 h-5 text-purple-600" />
                            </div>
                            <span className="text-sm text-gray-500">Total Views</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{(totalViews / 1000000).toFixed(1)}M</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-green-50 rounded-lg">
                                <TrendingUp className="w-5 h-5 text-green-600" />
                            </div>
                            <span className="text-sm text-gray-500">Conversões</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{totalConversions.toLocaleString()}</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-orange-50 rounded-lg">
                                <ExternalLink className="w-5 h-5 text-orange-600" />
                            </div>
                            <span className="text-sm text-gray-500">Taxa de Conversão</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">2.8%</div>
                    </div>
                </div>

                {/* Trackings Table */}
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                    <table className="w-full">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Creator / Vídeo</th>
                                <th className="text-left px-6 py-4 text-sm font-medium text-gray-500">Link</th>
                                <th className="text-center px-6 py-4 text-sm font-medium text-gray-500">Views</th>
                                <th className="text-center px-6 py-4 text-sm font-medium text-gray-500">Clicks</th>
                                <th className="text-center px-6 py-4 text-sm font-medium text-gray-500">Conversões</th>
                                <th className="text-center px-6 py-4 text-sm font-medium text-gray-500">Status</th>
                                <th className="text-center px-6 py-4 text-sm font-medium text-gray-500">Atualização</th>
                                <th className="px-6 py-4"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={8} className="text-center py-8">
                                        <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                                    </td>
                                </tr>
                            ) : (
                                trackings.map((tracking) => {
                                    const creatorHandle = tracking.creators?.handle || 'Unknown';
                                    const lastUpdateDate = tracking.last_update ? new Date(tracking.last_update).toLocaleDateString() : '-';

                                    return (
                                        <tr key={tracking.id} className="border-b border-gray-50 hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-gray-900">{creatorHandle}</div>
                                                <div className="text-sm text-gray-500">{tracking.video_title}</div>
                                            </td>
                                            <td className="px-6 py-4">
                                                <a href={tracking.link_url} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline text-sm flex items-center gap-1">
                                                    Link
                                                    <ExternalLink className="w-3 h-3" />
                                                </a>
                                            </td>
                                            <td className="px-6 py-4 text-center font-medium">{tracking.views}</td>
                                            <td className="px-6 py-4 text-center">{tracking.clicks.toLocaleString()}</td>
                                            <td className="px-6 py-4 text-center text-green-600 font-medium">{tracking.conversions}</td>
                                            <td className="px-6 py-4 text-center">
                                                <span className={cn(
                                                    "inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-full",
                                                    tracking.status === 'active' ? "bg-green-100 text-green-700" :
                                                        tracking.status === 'paused' ? "bg-yellow-100 text-yellow-700" : "bg-gray-100 text-gray-700"
                                                )}>
                                                    {tracking.status === 'active' ? <CheckCircle className="w-3 h-3" /> :
                                                        tracking.status === 'paused' ? <Clock className="w-3 h-3" /> :
                                                            <AlertCircle className="w-3 h-3" />}
                                                    {tracking.status === 'active' ? 'Ativo' : tracking.status === 'paused' ? 'Pausado' : 'Expirado'}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-center text-sm text-gray-500">{lastUpdateDate}</td>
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
            </main>
        </div>
    );
};

export default Trackings;
