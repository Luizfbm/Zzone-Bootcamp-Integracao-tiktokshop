import React, { useState, useEffect } from 'react';
import {
    Bell,
    Plus,
    Send,
    Clock,
    CheckCircle,
    Users,
    MoreHorizontal,
    Smartphone,
    Mail
} from 'lucide-react';
import Sidebar from './Sidebar';
import { cn } from '../lib/utils';
import { supabase } from '../lib/supabase';

interface Notification {
    id: string;
    title: string;
    message: string;
    status: string;
    sent_at: string;
    recipients_count: number;
    opened_count: number;
}

interface NotificacoesProps {
    onNavigate: (page: string) => void;
}

const Notificacoes: React.FC<NotificacoesProps> = ({ onNavigate }) => {
    const [filterStatus, setFilterStatus] = useState('all');
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchNotifications();
    }, []);

    const mockNotifications: Notification[] = [
        { id: '1', title: 'Novidade: Integração TikTok Shop!', message: 'Agora você pode ver seus dados do TikTok Shop diretamente no painel.', status: 'sent', sent_at: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), recipients_count: 1540, opened_count: 980 },
        { id: '2', title: 'Alerta: Estoque Baixo', message: 'Alguns produtos estão com estoque abaixo do mínimo.', status: 'sent', sent_at: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), recipients_count: 150, opened_count: 120 },
        { id: '3', title: 'Campanha de Black Friday', message: 'Prepare sua loja para a maior data do ano.', status: 'scheduled', sent_at: new Date(Date.now() + 1000 * 60 * 60 * 48).toISOString(), recipients_count: 2000, opened_count: 0 },
        { id: '4', title: 'Dicas de Engajamento', message: 'Como aumentar suas views em 50%.', status: 'draft', sent_at: '', recipients_count: 0, opened_count: 0 },
    ];

    const fetchNotifications = async () => {
        try {
            const { data, error } = await supabase
                .from('notifications')
                .select('*')
                .order('sent_at', { ascending: false });

            // If error or no data, fall back to mock
            if (!error && data && data.length > 0) {
                setNotifications(data);
            } else {
                console.log("Using mock data for notifications due to empty/error Supabase response");
                setNotifications(mockNotifications);
            }
        } catch (error) {
            console.error('Error fetching notifications:', error);
            setNotifications(mockNotifications);
        } finally {
            setLoading(false);
        }
    };

    const filteredNotifications = notifications.filter(n =>
        filterStatus === 'all' || n.status === filterStatus
    );

    const totalSent = notifications.filter(n => n.status === 'sent').reduce((sum, n) => sum + n.recipients_count, 0);
    const totalOpened = notifications.filter(n => n.status === 'sent').reduce((sum, n) => sum + n.opened_count, 0);
    const openRate = totalSent > 0 ? (totalOpened / totalSent) * 100 : 0;

    return (
        <div className="flex min-h-screen bg-gray-50 font-sans">
            <Sidebar activePage="notificacoes" onNavigate={onNavigate} />

            <main className="flex-1 ml-0 md:ml-64 p-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Notificações Push</h1>
                        <p className="text-sm text-gray-500 mt-1">Gerencie suas campanhas de push notification</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm font-medium">
                        <Plus className="w-4 h-4" />
                        Novo Envio
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-blue-50 rounded-lg"><Bell className="w-5 h-5 text-blue-600" /></div>
                            <span className="text-sm text-gray-500">Total Enviadas</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{notifications.filter(n => n.status === 'sent').length}</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-green-50 rounded-lg"><Users className="w-5 h-5 text-green-600" /></div>
                            <span className="text-sm text-gray-500">Destinatários</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{totalSent.toLocaleString()}</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-purple-50 rounded-lg"><Mail className="w-5 h-5 text-purple-600" /></div>
                            <span className="text-sm text-gray-500">Aberturas</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{totalOpened.toLocaleString()}</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-orange-50 rounded-lg"><Smartphone className="w-5 h-5 text-orange-600" /></div>
                            <span className="text-sm text-gray-500">Taxa de Abertura</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{openRate.toFixed(1)}%</div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex gap-2 mb-6">
                    {['all', 'sent', 'scheduled', 'draft'].map((status) => (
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
                            {status === 'all' ? 'Todas' : status === 'sent' ? 'Enviadas' : status === 'scheduled' ? 'Agendadas' : 'Rascunhos'}
                        </button>
                    ))}
                </div>

                {/* Notifications List */}
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
                    <div className="divide-y divide-gray-50">
                        {loading ? (
                            <div className="p-8 text-center">
                                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                            </div>
                        ) : (
                            filteredNotifications.map((notif) => (
                                <div key={notif.id} className="p-5 hover:bg-gray-50">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <div className="flex items-center gap-3 mb-2">
                                                <h3 className="text-lg font-semibold text-gray-900">{notif.title}</h3>
                                                <span className={cn(
                                                    "px-2 py-1 text-xs font-medium rounded-full flex items-center gap-1",
                                                    notif.status === 'sent' ? "bg-green-100 text-green-700" :
                                                        notif.status === 'scheduled' ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-700"
                                                )}>
                                                    {notif.status === 'sent' ? <CheckCircle className="w-3 h-3" /> :
                                                        notif.status === 'scheduled' ? <Clock className="w-3 h-3" /> :
                                                            <Send className="w-3 h-3" />}
                                                    {notif.status === 'sent' ? 'Enviada' : notif.status === 'scheduled' ? 'Agendada' : 'Rascunho'}
                                                </span>
                                            </div>
                                            <p className="text-gray-600 mb-3">{notif.message}</p>
                                            {notif.status !== 'draft' && (
                                                <div className="flex items-center gap-6 text-sm text-gray-500">
                                                    <span className="flex items-center gap-1">
                                                        <Clock className="w-4 h-4" />
                                                        {new Date(notif.sent_at).toLocaleString()}
                                                    </span>
                                                    <span className="flex items-center gap-1">
                                                        <Users className="w-4 h-4" />
                                                        {notif.recipients_count.toLocaleString()} destinatários
                                                    </span>
                                                    {notif.status === 'sent' && (
                                                        <span className="flex items-center gap-1 text-green-600">
                                                            <Mail className="w-4 h-4" />
                                                            {notif.opened_count.toLocaleString()} aberturas ({((notif.opened_count / notif.recipients_count) * 100).toFixed(1)}%)
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                        <button className="p-2 hover:bg-gray-200 rounded-lg">
                                            <MoreHorizontal className="w-5 h-5 text-gray-400" />
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Notificacoes;
