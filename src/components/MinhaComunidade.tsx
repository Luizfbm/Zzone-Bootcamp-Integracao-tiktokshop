
import React, { useState, useEffect } from 'react';
import {
  Search,
  Plus,
  Filter,
  MoreHorizontal,
  Instagram,
  Youtube,
  MessageCircle,
  Users,
  Heart,
  Eye,
  ChevronDown,
  UserPlus,
  Mail
} from 'lucide-react';
import Sidebar from './Sidebar';
import { cn } from '../lib/utils';
import { supabase } from '../lib/supabase';

interface Creator {
  id: string;
  name: string;
  handle: string;
  avatar_url: string;
  followers_count: string;
  engagement_rate: number;
  platform: string;
  status: string;
  tags: string[];
}

const getPlatformIcon = (platform: string) => {
  switch (platform) {
    case 'instagram': return Instagram;
    case 'youtube': return Youtube;
    case 'tiktok': return MessageCircle;
    default: return MessageCircle;
  }
};

interface MinhaComunidadeProps {
  onNavigate: (page: string) => void;
}

const MinhaComunidade: React.FC<MinhaComunidadeProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [creators, setCreators] = useState<Creator[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCreators();
  }, []);

  const fetchCreators = async () => {
    try {
      const { data, error } = await supabase
        .from('creators')
        .select('*');

      if (error) throw error;
      if (data) setCreators(data);
    } catch (error) {
      console.error('Error fetching creators:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredCreators = creators.filter(creator => {
    const matchesSearch = creator.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.handle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = filterStatus === 'all' || creator.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="flex min-h-screen bg-gray-50 font-sans">
      <Sidebar activePage="comunidade" onNavigate={onNavigate} />

      <main className="flex-1 ml-0 md:ml-64 p-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Minha Comunidade</h1>
            <p className="text-sm text-gray-500 mt-1">Gerencie seus creators e influenciadores</p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-colors text-sm font-medium">
            <UserPlus className="w-4 h-4" />
            Adicionar Creator
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blue-50 rounded-lg">
                <Users className="w-5 h-5 text-blue-600" />
              </div>
              <span className="text-sm text-gray-500">Total Creators</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{creators.length}</div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-green-50 rounded-lg">
                <Heart className="w-5 h-5 text-green-600" />
              </div>
              <span className="text-sm text-gray-500">Ativos</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{creators.filter(c => c.status === 'active').length}</div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-yellow-50 rounded-lg">
                <Eye className="w-5 h-5 text-yellow-600" />
              </div>
              <span className="text-sm text-gray-500">Pendentes</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">{creators.filter(c => c.status === 'pending').length}</div>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-purple-50 rounded-lg">
                <Eye className="w-5 h-5 text-purple-600" />
              </div>
              <span className="text-sm text-gray-500">Alcance Total</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">3.5M</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar creators..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setFilterStatus('all')}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                filterStatus === 'all' ? "bg-blue-600 text-white" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
              )}
            >
              Todos
            </button>
            <button
              onClick={() => setFilterStatus('active')}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                filterStatus === 'active' ? "bg-green-600 text-white" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
              )}
            >
              Ativos
            </button>
            <button
              onClick={() => setFilterStatus('pending')}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-colors",
                filterStatus === 'pending' ? "bg-yellow-600 text-white" : "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50"
              )}
            >
              Pendentes
            </button>
          </div>
        </div>

        {/* Creators Grid */}
        {loading ? (
          <div className="flex justify-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCreators.map((creator) => {
              const PlatformIcon = getPlatformIcon(creator.platform);
              return (
                <div key={creator.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 hover:shadow-md transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <img src={creator.avatar_url} alt={creator.name} className="w-12 h-12 rounded-full" />
                      <div>
                        <h3 className="font-semibold text-gray-900">{creator.name}</h3>
                        <p className="text-sm text-gray-500">{creator.handle}</p>
                      </div>
                    </div>
                    <button className="p-1 hover:bg-gray-100 rounded">
                      <MoreHorizontal className="w-5 h-5 text-gray-400" />
                    </button>
                  </div>

                  <div className="flex items-center gap-4 mb-4">
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Users className="w-4 h-4" />
                      {creator.followers_count}
                    </div>
                    <div className="flex items-center gap-1 text-sm text-gray-600">
                      <Heart className="w-4 h-4" />
                      {creator.engagement_rate}%
                    </div>
                    <div className="flex items-center gap-1">
                      <PlatformIcon className="w-4 h-4 text-gray-600" />
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {creator.tags && creator.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <span className={cn(
                      "px-2 py-1 text-xs font-medium rounded-full",
                      creator.status === 'active' ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                    )}>
                      {creator.status === 'active' ? 'Ativo' : 'Pendente'}
                    </span>
                    <button className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700">
                      <Mail className="w-4 h-4" />
                      Contatar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default MinhaComunidade;

