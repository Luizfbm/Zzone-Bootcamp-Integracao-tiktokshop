import React from 'react';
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
    ShoppingCart
} from 'lucide-react';
import { cn } from '../lib/utils';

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

interface SidebarProps {
    activePage: string;
    onNavigate: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, onNavigate }) => {
    const menuItems = [
        { id: 'dashboard', icon: LayoutDashboard, label: 'Visão geral' },
        { id: 'tiktok', icon: ShoppingCart, label: 'TikTok Shop' },
        { id: 'comunidade', icon: Users, label: 'Minha comunidade' },
        { id: 'campanhas', icon: Megaphone, label: 'Campanhas' },
        { id: 'social', icon: Radio, label: 'Social Listening' },
        { id: 'trackings', icon: Target, label: 'Trackings' },
        { id: 'seeding', icon: Gift, label: 'Seeding' },
        { id: 'financeiro', icon: CreditCard, label: 'Financeiro' },
        { id: 'notificacoes', icon: Bell, label: 'Notificações Push' },
    ];

    return (
        <aside className="w-64 bg-white border-r border-gray-100 flex-shrink-0 fixed h-full z-10 hidden md:block">
            <div className="p-6">
                <div className="flex items-center gap-2 mb-8 text-red-500 font-bold text-xl">
                    <div className="w-8 h-8 relative">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8">
                            <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z" />
                        </svg>
                    </div>
                    <span>Inbazz</span>
                </div>
            </div>

            <nav className="space-y-1">
                {menuItems.map((item) => (
                    <SidebarItem
                        key={item.id}
                        icon={item.icon}
                        label={item.label}
                        active={activePage === item.id}
                        onClick={() => onNavigate(item.id)}
                    />
                ))}
            </nav>

            <div className="absolute bottom-8 w-full px-6">
                <div className="flex items-center gap-3 text-gray-500 text-sm cursor-pointer hover:text-gray-900">
                    <Settings className="w-5 h-5" />
                    <span>Configurações</span>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
