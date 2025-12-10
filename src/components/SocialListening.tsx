import React, { useState, useEffect } from 'react';
import {
    Search,
    TrendingUp,
    Hash,
    MessageCircle,
    Heart,
    Eye,
    Share2,
    BarChart2
} from 'lucide-react';
import Sidebar from './Sidebar';
import { cn } from '../lib/utils';
import { supabase } from '../lib/supabase';

interface SocialMention {
    id: string;
    user_handle: string;
    content: string;
    platform: string;
    sentiment: string;
    likes: number;
    posted_at: string;
}

const mockTrending = [
    { id: 1, hashtag: '#produtoviral', posts: '12.5K', growth: '+45%' },
    { id: 2, hashtag: '#unboxing', posts: '8.2K', growth: '+23%' },
    { id: 3, hashtag: '#review2024', posts: '5.6K', growth: '+12%' },
    { id: 4, hashtag: '#tiktokmademebuyit', posts: '3.4K', growth: '+8%' },
];

interface SocialListeningProps {
    onNavigate: (page: string) => void;
}

const SocialListening: React.FC<SocialListeningProps> = ({ onNavigate }) => {
    const [mentions, setMentions] = useState<SocialMention[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchMentions();
    }, []);

    const fetchMentions = async () => {
        try {
            const { data, error } = await supabase
                .from('social_mentions')
                .select('*')
                .order('posted_at', { ascending: false });

            if (error) throw error;
            if (data) setMentions(data);
        } catch (error) {
            console.error('Error fetching mentions:', error);
        } finally {
            setLoading(false);
        }
    };

    const getRelativeTime = (dateString: string) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

        if (diffInSeconds < 60) return `${diffInSeconds}s`;
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h`;
        return `${Math.floor(diffInSeconds / 86400)}d`;
    };

    return (
        <div className="flex min-h-screen bg-gray-50 font-sans">
            <Sidebar activePage="social" onNavigate={onNavigate} />

            <main className="flex-1 ml-0 md:ml-64 p-8">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-gray-900">Social Listening</h1>
                    <p className="text-sm text-gray-500 mt-1">Monitore menções e tendências sobre sua marca</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-blue-50 rounded-lg"><MessageCircle className="w-5 h-5 text-blue-600" /></div>
                            <span className="text-sm text-gray-500">Menções (7d)</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{mentions.length > 0 ? mentions.length : '1,247'}</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-green-50 rounded-lg"><TrendingUp className="w-5 h-5 text-green-600" /></div>
                            <span className="text-sm text-gray-500">Sentimento Positivo</span>
                        </div>
                        <div className="text-2xl font-bold text-green-600">
                            {mentions.length > 0
                                ? Math.round((mentions.filter(m => m.sentiment === 'positive').length / mentions.length) * 100) + '%'
                                : '78%'}
                        </div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-purple-50 rounded-lg"><Eye className="w-5 h-5 text-purple-600" /></div>
                            <span className="text-sm text-gray-500">Alcance Potencial</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">4.2M</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-orange-50 rounded-lg"><Share2 className="w-5 h-5 text-orange-600" /></div>
                            <span className="text-sm text-gray-500">Compartilhamentos</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">856</div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Recent Mentions */}
                    <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm">
                        <div className="p-4 border-b border-gray-100">
                            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                <MessageCircle className="w-5 h-5 text-blue-600" />
                                Menções Recentes
                            </h2>
                        </div>
                        <div className="p-4 space-y-4 max-h-[500px] overflow-y-auto">
                            {loading ? (
                                <div className="text-center p-4">Carregando menções...</div>
                            ) : (
                                mentions.map((mention) => (
                                    <div key={mention.id} className="p-4 border border-gray-100 rounded-lg hover:bg-gray-50">
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="flex items-center gap-2">
                                                <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-sm font-medium">
                                                    {mention.user_handle[1]?.toUpperCase() || 'U'}
                                                </div>
                                                <div>
                                                    <div className="font-medium text-gray-900">{mention.user_handle}</div>
                                                    <div className="text-xs text-gray-500">{mention.platform} • {getRelativeTime(mention.posted_at)}</div>
                                                </div>
                                            </div>
                                            <span className={cn(
                                                "px-2 py-1 text-xs font-medium rounded-full",
                                                mention.sentiment === 'positive' ? "bg-green-100 text-green-700" :
                                                    mention.sentiment === 'negative' ? "bg-red-100 text-red-700" : "bg-gray-100 text-gray-700"
                                            )}>
                                                {mention.sentiment === 'positive' ? '😊 Positivo' : mention.sentiment === 'negative' ? '😔 Negativo' : '😐 Neutro'}
                                            </span>
                                        </div>
                                        <p className="text-gray-700 mb-2">{mention.content}</p>
                                        <div className="flex items-center gap-2 text-sm text-gray-500">
                                            <Heart className="w-4 h-4" /> {mention.likes}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Trending */}
                    <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
                        <div className="p-4 border-b border-gray-100">
                            <h2 className="text-lg font-semibold text-gray-900 flex items-center gap-2">
                                <Hash className="w-5 h-5 text-purple-600" />
                                Trending Hashtags
                            </h2>
                        </div>
                        <div className="p-4 space-y-3">
                            {mockTrending.map((trend) => (
                                <div key={trend.id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
                                    <div>
                                        <div className="font-medium text-blue-600">{trend.hashtag}</div>
                                        <div className="text-sm text-gray-500">{trend.posts} posts</div>
                                    </div>
                                    <span className="text-green-600 font-medium text-sm">{trend.growth}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SocialListening;
