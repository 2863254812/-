
import React from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { User, Role } from '../types';

interface LayoutProps {
  user: User;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ user, onLogout }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { label: '基础配置', path: '/config', roles: [Role.ADMIN] },
    { label: '数据管理', path: '/data-manage', roles: [Role.ADMIN, Role.OPERATIONS, Role.PROCUREMENT, Role.READONLY] },
    { label: '需求预测', path: '/forecast', roles: [Role.ADMIN, Role.OPERATIONS, Role.PROCUREMENT, Role.READONLY] },
    { label: '库存优化', path: '/optimize', roles: [Role.ADMIN, Role.OPERATIONS, Role.PROCUREMENT, Role.READONLY] },
    { label: '风险管控', path: '/risk', roles: [Role.ADMIN, Role.OPERATIONS, Role.PROCUREMENT, Role.READONLY] },
    { label: '决策落地', path: '/decision', roles: [Role.ADMIN, Role.OPERATIONS, Role.PROCUREMENT, Role.READONLY] },
  ];

  const filteredNav = navItems.filter(item => item.roles.includes(user.role));

  const getBreadcrumbs = () => {
    const path = location.pathname;
    const current = navItems.find(item => item.path === path);
    return (
      <div className="flex items-center text-sm text-gray-500 h-10 px-5 bg-white border-b border-gray-100">
        <Link to="/" className="hover:text-blue-600">首页</Link>
        <span className="mx-2">/</span>
        <span className="text-blue-600 font-medium">{current?.label || '当前页面'}</span>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Top Nav */}
      <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">I</div>
            <span className="text-lg font-bold text-gray-800">库存优化智能决策系统</span>
          </div>
          <nav className="flex items-center gap-1">
            {filteredNav.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-4 py-2 rounded-md transition-colors text-sm font-medium ${
                  location.pathname === item.path ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:text-blue-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <img src="https://picsum.photos/32/32" className="w-8 h-8 rounded-full border border-gray-200" alt="avatar" />
            <div className="flex flex-col">
              <span className="text-sm font-semibold text-gray-700">{user.account}</span>
              <span className="text-xs text-gray-400 capitalize">{user.role.toLowerCase()}</span>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="text-gray-400 hover:text-red-500 p-2 transition-colors"
          >
            退出
          </button>
        </div>
      </header>

      {/* Breadcrumbs */}
      {getBreadcrumbs()}

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
