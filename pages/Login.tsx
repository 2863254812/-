
import React, { useState } from 'react';
import { User, Role } from '../types';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [account, setAccount] = useState('');
  const [password, setPassword] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!account || !password || !code) {
      setError('请填写所有必填项');
      return;
    }

    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      let role = Role.OPERATIONS;
      if (account.toLowerCase().includes('admin')) role = Role.ADMIN;
      if (account.toLowerCase().includes('procure')) role = Role.PROCUREMENT;

      onLogin({
        account,
        role,
        token: 'mock-token-' + Date.now()
      });
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-slate-900 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
        <div className="absolute top-10 left-10 w-64 h-64 bg-blue-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-500 rounded-full blur-3xl"></div>
      </div>

      <div className="bg-white w-[400px] rounded-xl shadow-2xl p-8 z-10 transition-all">
        <div className="flex flex-col items-center mb-10">
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg">I</div>
          <h1 className="text-xl font-bold text-gray-800">库存优化智能决策系统</h1>
          <p className="text-sm text-gray-400 mt-1">Enterprise Inventory Solution</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">企业账号</label>
            <input
              type="text"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="请输入企业账号 (admin 为管理员)"
              value={account}
              onChange={(e) => setAccount(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">登录密码</label>
            <input
              type="password"
              className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
              placeholder="请输入密码"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">图形验证码</label>
              <input
                type="text"
                maxLength={4}
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="验证码"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
            <div className="w-32 flex items-end">
              <div className="w-full h-[46px] bg-slate-100 rounded-lg flex items-center justify-center font-mono text-xl tracking-widest text-blue-600 border border-gray-200 select-none cursor-pointer">
                8A2F
              </div>
            </div>
          </div>

          {error && <p className="text-red-500 text-xs text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg shadow-lg hover:shadow-xl transition-all flex items-center justify-center disabled:opacity-50"
          >
            {loading ? '登录中...' : '立即登录'}
          </button>

          <div className="flex items-center justify-between text-xs text-gray-500 pt-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" className="rounded" />
              记住密码
            </label>
            <a href="#" className="hover:text-blue-600">忘记密码？</a>
          </div>
        </form>

        <div className="mt-12 text-center">
          <p className="text-xs text-gray-300">©2025 库存优化智能决策系统. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
