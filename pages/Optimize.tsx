
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const OptimizePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dynamic');
  const [confirmed, setConfirmed] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="space-y-6">
      {/* Header Info Banner */}
      <div className="bg-blue-600 text-white p-4 rounded-xl shadow-lg flex justify-between items-center">
        <div>
          <h2 className="font-bold text-lg">库存优化决策中心</h2>
          <p className="text-xs text-blue-100 mt-1">关联预测ID: FOR_1740998400 | 决策模式: 动态分级响应 | 优化目标: 综合总成本最低</p>
        </div>
        <div className="flex gap-4">
          <div className="text-right">
            <p className="text-xs text-blue-100 uppercase">预计优化率</p>
            <p className="text-xl font-black">12.5% ↑</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-blue-100 uppercase">订单满足率</p>
            <p className="text-xl font-black">96.5%</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex border-b border-gray-100 px-6">
          {['静态策略', '动态策略', '策略对比'].map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(tab === '静态策略' ? 'static' : tab === '动态策略' ? 'dynamic' : 'compare')}
              className={`px-6 py-4 text-sm font-medium relative ${
                (activeTab === 'static' && tab === '静态策略') || 
                (activeTab === 'dynamic' && tab === '动态策略') || 
                (activeTab === 'compare' && tab === '策略对比') ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              {tab}
              {((activeTab === 'static' && tab === '静态策略') || 
                (activeTab === 'dynamic' && tab === '动态策略') || 
                (activeTab === 'compare' && tab === '策略对比')) && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600"></div>
              )}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'dynamic' && (
            <div className="space-y-8">
              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-800 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-blue-600 rounded"></span>
                    多阶段补货决策表 (未来13周)
                  </h3>
                  <button className="text-xs bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg text-slate-600 font-bold transition-all">生成最优方案</button>
                </div>
                <div className="overflow-x-auto border border-gray-100 rounded-xl">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead className="bg-slate-50 border-b border-gray-100">
                      <tr>
                        <th className="px-6 py-3 font-semibold text-gray-500">周次</th>
                        <th className="px-6 py-3 font-semibold text-gray-500">节点名称</th>
                        <th className="px-6 py-3 font-semibold text-gray-500">当前库存</th>
                        <th className="px-6 py-3 font-semibold text-gray-500">预测需求</th>
                        <th className="px-6 py-3 font-semibold text-gray-500">建议补货量</th>
                        <th className="px-6 py-3 font-semibold text-gray-500">实际补货量 (可调)</th>
                        <th className="px-6 py-3 font-semibold text-gray-500">成本预估</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {[1, 2, 3].map(w => (
                        <tr key={w}>
                          <td className="px-6 py-4 font-bold text-gray-700">Week {w}</td>
                          <td className="px-6 py-4">中央仓-线上官方店</td>
                          <td className="px-6 py-4">500</td>
                          <td className="px-6 py-4">1250</td>
                          <td className="px-6 py-4 font-bold text-green-600">800</td>
                          <td className="px-6 py-4">
                            <input type="number" defaultValue={800} className="w-24 px-2 py-1 border border-blue-200 rounded focus:ring-2 focus:ring-blue-100 outline-none" />
                          </td>
                          <td className="px-6 py-4 text-gray-500">¥4,000.00</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-gray-800 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-indigo-600 rounded"></span>
                    前置仓协同调拨方案
                  </h3>
                </div>
                <div className="overflow-x-auto border border-gray-100 rounded-xl">
                  <table className="w-full text-sm text-left border-collapse">
                    <thead className="bg-slate-50 border-b border-gray-100">
                      <tr>
                        <th className="px-6 py-3 font-semibold text-gray-500">周次</th>
                        <th className="px-6 py-3 font-semibold text-gray-500">调出节点</th>
                        <th className="px-6 py-3 font-semibold text-gray-500">调入节点</th>
                        <th className="px-6 py-3 font-semibold text-gray-500">建议调拨量</th>
                        <th className="px-6 py-3 font-semibold text-gray-500">距离/费用</th>
                        <th className="px-6 py-3 font-semibold text-gray-500">执行状态</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      <tr>
                        <td className="px-6 py-4 font-bold">Week 1</td>
                        <td className="px-6 py-4">华东前置仓</td>
                        <td className="px-6 py-4">华北前置仓</td>
                        <td className="px-6 py-4 font-bold text-blue-600">200 件</td>
                        <td className="px-6 py-4">150km / ¥1,200</td>
                        <td className="px-6 py-4"><span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs">智能规划中</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-10 right-10 flex gap-4">
        <button 
          onClick={() => setConfirmed(true)}
          className={`px-10 py-3 bg-white border-2 border-blue-600 text-blue-600 rounded-xl shadow-xl font-bold hover:bg-blue-50 transition-all ${confirmed ? 'bg-blue-600 !text-white' : ''}`}
        >
          {confirmed ? '策略已确认 ✓' : '确认当前优化策略'}
        </button>
        <button 
          onClick={() => navigate('/risk')}
          className={`px-10 py-3 bg-blue-600 text-white rounded-xl shadow-xl font-bold hover:bg-blue-700 transition-all transform hover:-translate-y-1 ${!confirmed ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={!confirmed}
        >
          进入 VOM 风险监控 →
        </button>
      </div>
    </div>
  );
};

export default OptimizePage;
