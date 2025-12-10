import React, { useState, useEffect } from 'react';
import {
    DollarSign,
    TrendingUp,
    TrendingDown,
    CreditCard,
    ArrowUpRight,
    ArrowDownRight,
    Download,
    Calendar
} from 'lucide-react';
import Sidebar from './Sidebar';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';
import { supabase } from '../lib/supabase';

interface Transaction {
    id: string;
    description: string;
    type: 'income' | 'expense';
    amount: number;
    date: string;
    category: string;
    status: string;
}

interface FinanceiroProps {
    onNavigate: (page: string) => void;
}

interface ChartDataPoint {
    month: string;
    year: number;
    monthIndex: number;
    receita: number;
    despesas: number;
}

const Financeiro: React.FC<FinanceiroProps> = ({ onNavigate }) => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [loading, setLoading] = useState(true);
    const [chartData, setChartData] = useState<ChartDataPoint[]>([]);

    useEffect(() => {
        fetchTransactions();
    }, []);

    const mockTransactions: Transaction[] = [
        { id: '1', description: 'Venda TikTok Shop #ORD-7829', type: 'income', amount: 245.50, date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), category: 'Vendas', status: 'completed' },
        { id: '2', description: 'Campanha Influencer @mariasilveira', type: 'expense', amount: 1200.00, date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), category: 'Marketing', status: 'completed' },
        { id: '3', description: 'Venda TikTok Shop #ORD-7830', type: 'income', amount: 189.90, date: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), category: 'Vendas', status: 'completed' },
        { id: '4', description: 'Assinatura Ferramentas IA', type: 'expense', amount: 299.00, date: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), category: 'Software', status: 'completed' },
        { id: '5', description: 'Venda TikTok Shop #ORD-7831', type: 'income', amount: 450.00, date: new Date(Date.now() - 1000 * 60 * 60 * 96).toISOString(), category: 'Vendas', status: 'completed' },
    ];

    const fetchTransactions = async () => {
        try {
            const { data, error } = await supabase
                .from('finance_transactions')
                .select('*')
                .order('date', { ascending: false });

            // If error or no data, fall back to mock
            if (!error && data && data.length > 0) {
                setTransactions(data);
                processChartData(data);
            } else {
                console.log("Using mock data due to empty/error Supabase response");
                setTransactions(mockTransactions);
                processChartData(mockTransactions);
            }
        } catch (error) {
            console.error('Error fetching transactions:', error);
            setTransactions(mockTransactions);
            processChartData(mockTransactions);
        } finally {
            setLoading(false);
        }
    };

    const processChartData = (data: Transaction[]) => {
        // Simple aggregation by month for the last 6 months
        const months = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];
        const currentMonth = new Date().getMonth();
        const last6Months: ChartDataPoint[] = [];

        for (let i = 5; i >= 0; i--) {
            const d = new Date();
            d.setMonth(currentMonth - i);
            last6Months.push({
                month: months[d.getMonth()],
                year: d.getFullYear(),
                monthIndex: d.getMonth(),
                receita: 0,
                despesas: 0
            });
        }

        data.forEach(tx => {
            const txDate = new Date(tx.date);
            const monthIndex = txDate.getMonth();
            const year = txDate.getFullYear();

            const monthData = last6Months.find(m => m.monthIndex === monthIndex && m.year === year);
            if (monthData) {
                if (tx.type === 'income') {
                    monthData.receita += tx.amount;
                } else {
                    monthData.despesas += Math.abs(tx.amount);
                }
            }
        });

        setChartData(last6Months);
    };

    const totalReceita = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
    const totalDespesas = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + Math.abs(t.amount), 0);
    const lucroLiquido = totalReceita - totalDespesas;
    const margin = totalReceita > 0 ? (lucroLiquido / totalReceita) * 100 : 0;

    return (
        <div className="flex min-h-screen bg-gray-50 font-sans">
            <Sidebar activePage="financeiro" onNavigate={onNavigate} />

            <main className="flex-1 ml-0 md:ml-64 p-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">Financeiro</h1>
                        <p className="text-sm text-gray-500 mt-1">Acompanhe receitas, despesas e lucros</p>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors text-sm font-medium">
                        <Download className="w-4 h-4" />
                        Exportar Relatório
                    </button>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <div className="p-2 bg-green-50 rounded-lg"><TrendingUp className="w-5 h-5 text-green-600" /></div>
                            <span className="flex items-center text-green-600 text-sm"><ArrowUpRight className="w-4 h-4" />+12%</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">R$ {totalReceita.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">Receita Total</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <div className="p-2 bg-red-50 rounded-lg"><TrendingDown className="w-5 h-5 text-red-600" /></div>
                            <span className="flex items-center text-red-600 text-sm"><ArrowDownRight className="w-4 h-4" />+8%</span>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">R$ {totalDespesas.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">Despesas Total</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <div className="p-2 bg-blue-50 rounded-lg"><DollarSign className="w-5 h-5 text-blue-600" /></div>
                            <span className="flex items-center text-green-600 text-sm"><ArrowUpRight className="w-4 h-4" />+15%</span>
                        </div>
                        <div className="text-2xl font-bold text-green-600">R$ {lucroLiquido.toLocaleString()}</div>
                        <div className="text-sm text-gray-500">Lucro Líquido</div>
                    </div>
                    <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
                        <div className="flex items-center justify-between mb-3">
                            <div className="p-2 bg-purple-50 rounded-lg"><CreditCard className="w-5 h-5 text-purple-600" /></div>
                        </div>
                        <div className="text-2xl font-bold text-gray-900">{margin.toFixed(1)}%</div>
                        <div className="text-sm text-gray-500">Margem de Lucro</div>
                    </div>
                </div>

                {/* Chart */}
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6 mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 mb-4">Receita vs Despesas</h2>
                    <div className="h-[300px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData.length > 0 ? chartData : [{ month: '', receita: 0, despesas: 0 }]}>
                                <defs>
                                    <linearGradient id="colorReceita" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorDespesas" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} tickFormatter={(v) => `R$${v / 1000}k`} />
                                <Tooltip formatter={(value: number) => [`R$ ${value.toLocaleString()}`, '']} />
                                <Area type="monotone" dataKey="receita" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorReceita)" name="Receita" />
                                <Area type="monotone" dataKey="despesas" stroke="#ef4444" strokeWidth={2} fillOpacity={1} fill="url(#colorDespesas)" name="Despesas" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Transactions */}
                <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
                    <div className="p-4 border-b border-gray-100">
                        <h2 className="text-lg font-semibold text-gray-900">Transações Recentes</h2>
                    </div>
                    <div className="divide-y divide-gray-50">
                        {loading ? (
                            <div className="p-8 text-center">
                                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
                            </div>
                        ) : (
                            transactions.map((tx) => (
                                <div key={tx.id} className="flex items-center justify-between p-4 hover:bg-gray-50">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2 rounded-lg ${tx.type === 'income' ? 'bg-green-50' : 'bg-red-50'}`}>
                                            {tx.type === 'income' ? <ArrowUpRight className="w-5 h-5 text-green-600" /> : <ArrowDownRight className="w-5 h-5 text-red-600" />}
                                        </div>
                                        <div>
                                            <div className="font-medium text-gray-900">{tx.description}</div>
                                            <div className="text-sm text-gray-500">{tx.category} • {new Date(tx.date).toLocaleDateString()}</div>
                                        </div>
                                    </div>
                                    <div className={`text-lg font-semibold ${tx.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                                        {tx.type === 'income' ? '+' : ''}R$ {Math.abs(tx.amount).toLocaleString()}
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

export default Financeiro;
