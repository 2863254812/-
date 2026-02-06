
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const DecisionPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('integration');
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      {/* Plan Summary Card */}
      <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-700 to-indigo-800 p-8 text-white relative">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <div className="w-32 h-32 border-[20px] border-white rounded-full"></div>
          </div>
          <div className="relative z-10 flex justify-between items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-200 mb-2">Final Strategic Solution</p>
              <h1 className="text-3xl font-black">库存优化智能决策方案_20250301</h1>
              <div className="flex gap-4 mt-4">
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs">方案编号: DEC1741005822</span>
                <span className="px-3 py-1 bg-white/10 rounded-full text-xs">生成角色: 系统管理员</span>
              </div>
            </div>
            <div className="flex gap-3">
              <button className="px-6 py-2 bg-white text-blue-800 rounded-lg font-bold hover:bg-blue-50 transition-all">
                预览报告
              </button>
              <button className="px-6 py-2 bg-green-500 text-white rounded-lg font-bold hover:bg-green-600 shadow-lg transition-all">
                一键导出 (PDF/Word/PPT)
              </button>
            </div>
          </div>
        </div>

        <div className="flex border-b border-gray-100 bg-slate-50">
          {['方案整合', '落地规划', '任务跟踪'].map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(tab === '方案整合' ? 'integration' : tab === '落地规划' ? 'planning' : 'tracking')}
              className={`px-8 py-4 text-sm font-bold relative transition-all ${
                (activeTab === 'integration' && tab === '方案整合') || 
                (activeTab === 'planning' && tab === '落地规划') ||
                (activeTab === 'tracking' && tab === '任务跟踪') ? 'text-blue-600 bg-white' : 'text-gray-500 hover:text-blue-600'
              }`}
            >
              {tab}
              {activeTab === (tab === '方案整合' ? 'integration' : tab === '落地规划' ? 'planning' : 'tracking') && (
                <div className="absolute top-0 left-0 w-full h-1 bg-blue-600"></div>
              )}
            </button>
          ))}
        </div>

        <div className="p-8">
          {activeTab === 'integration' && (
            <div className="grid grid-cols-12 gap-12">
              <div className="col-span-12 lg:col-span-8 space-y-8">
                <section>
                  <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-blue-600 rounded"></span>
                    决策逻辑链路摘要
                  </h3>
                  <div className="bg-slate-50 p-6 rounded-2xl space-y-4">
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">1</div>
                      <div>
                        <p className="font-bold text-gray-700">需求预测 (Forecast)</p>
                        <p className="text-sm text-gray-500">基于 Att-LSTM-XGBoost 模型，预测未来 13 周需求均值为 1,450 件/周，置信区间 [1,320, 1,580]。</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">2</div>
                      <div>
                        <p className="font-bold text-gray-700">库存策略 (Optimize)</p>
                        <p className="text-sm text-gray-500">采用 (s, S) 动态响应策略，建议 Week 1 补货 800 件，并开启华东至华北的跨区调拨 (200 件) 以平衡库存。</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">3</div>
                      <div>
                        <p className="font-bold text-gray-700">风险防御 (Risk)</p>
                        <p className="text-sm text-gray-500">针对主材价格波动 (+15.4%)，已在安全库存中预留 15% 的缓冲系数以对冲供应风险。</p>
                      </div>
                    </div>
                  </div>
                </section>

                <section>
                  <h3 className="text-lg font-bold text-gray-800 mb-4">商业价值量化预览</h3>
                  <div className="grid grid-cols-3 gap-6">
                    <div className="p-6 border border-gray-100 rounded-2xl text-center">
                      <p className="text-3xl font-black text-blue-600">12.5%</p>
                      <p className="text-xs text-gray-400 font-bold mt-1 uppercase">综合成本降低</p>
                    </div>
                    <div className="p-6 border border-gray-100 rounded-2xl text-center">
                      <p className="text-3xl font-black text-green-600">1.5%</p>
                      <p className="text-xs text-gray-400 font-bold mt-1 uppercase">订单满足率提升</p>
                    </div>
                    <div className="p-6 border border-gray-100 rounded-2xl text-center">
                      <p className="text-3xl font-black text-indigo-600">8.3%</p>
                      <p className="text-xs text-gray-400 font-bold mt-1 uppercase">库存周转率提升</p>
                    </div>
                  </div>
                </section>
              </div>

              <div className="col-span-12 lg:col-span-4 bg-slate-50 p-6 rounded-2xl h-fit">
                <h3 className="font-bold text-gray-800 mb-6">决策执行检核表</h3>
                <div className="space-y-4">
                  {[
                    { label: '基础配置校验', status: 'pass' },
                    { label: '需求模型拟合度 (R² > 0.9)', status: 'pass' },
                    { label: '库存成本模型收敛性', status: 'pass' },
                    { label: 'VOM 风险模拟覆盖率', status: 'pass' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-100">
                      <span className="text-sm text-gray-600">{item.label}</span>
                      <span className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center text-white text-[10px]">✓</span>
                    </div>
                  ))}
                </div>
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <p className="text-xs text-gray-400 italic">"AI 引擎已通过 10,000 次蒙特卡洛模拟验证方案鲁棒性"</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'planning' && (
            <div className="space-y-8">
              <div className="overflow-x-auto border border-gray-100 rounded-xl">
                <table className="w-full text-sm text-left border-collapse">
                  <thead className="bg-slate-50 border-b border-gray-100">
                    <tr>
                      <th className="px-6 py-4 font-semibold text-gray-600">实施阶段</th>
                      <th className="px-6 py-4 font-semibold text-gray-600">时间周期</th>
                      <th className="px-6 py-4 font-semibold text-gray-600">核心任务</th>
                      <th className="px-6 py-4 font-semibold text-gray-600">责任部门</th>
                      <th className="px-6 py-4 font-semibold text-gray-600">当前状态</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    <tr>
                      <td className="px-6 py-4 font-bold">试点阶段 (Pilot)</td>
                      <td className="px-6 py-4">W1 - W4</td>
                      <td className="px-6 py-4">中央仓动态补货方案试运行</td>
                      <td className="px-6 py-4">仓储部 / 采购部</td>
                      <td className="px-6 py-4"><span className="px-2 py-1 bg-blue-50 text-blue-600 rounded text-xs font-bold">进行中</span></td>
                    </tr>
                    <tr>
                      <td className="px-6 py-4 font-bold">推广阶段 (Expansion)</td>
                      <td className="px-6 py-4">W5 - W9</td>
                      <td className="px-6 py-4">全渠道前置仓跨区调拨开启</td>
                      <td className="px-6 py-4">运营部</td>
                      <td className="px-6 py-4"><span className="px-2 py-1 bg-gray-100 text-gray-500 rounded text-xs font-bold">未开始</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-center gap-4">
        <button 
          onClick={() => navigate('/')}
          className="px-12 py-4 bg-gray-100 text-gray-600 rounded-2xl font-bold hover:bg-gray-200 transition-all"
        >
          返回系统首页
        </button>
        <button 
          className="px-12 py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-xl hover:bg-blue-700 transition-all transform hover:scale-105"
        >
          确认并正式落地决策方案
        </button>
      </div>
    </div>
  );
};

export default DecisionPage;
