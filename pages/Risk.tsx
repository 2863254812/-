
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const RiskPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('monitor');
  const [simulationComplete, setSimulationComplete] = useState(false);
  const chartRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (chartRef.current) {
      const chart = (window as any).echarts.init(chartRef.current);
      const option = {
        title: { text: 'VOM 风险因子波动监控 (近30天)' },
        tooltip: { trigger: 'axis' },
        xAxis: { type: 'category', data: Array.from({length: 30}, (_, i) => `${i+1}d`) },
        yAxis: { type: 'value', name: '波动率 %' },
        series: [
          { name: '主材价格', type: 'line', data: Array.from({length: 30}, () => Math.random() * 10 - 2) },
          { name: '海运指数', type: 'line', data: Array.from({length: 30}, () => Math.random() * 20 - 5) }
        ]
      };
      chart.setOption(option);
      return () => chart.dispose();
    }
  }, [activeTab]);

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-2xl flex flex-wrap gap-12 items-center">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full border-4 border-red-500/30 flex items-center justify-center relative">
            <span className="text-xl font-black text-red-500">68</span>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-ping"></div>
          </div>
          <div>
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">当前风险指数</p>
            <p className="text-sm font-bold text-red-400">中高风险 (VOM 预警中)</p>
          </div>
        </div>

        <div className="h-10 w-[1px] bg-white/10 hidden lg:block"></div>

        <div className="flex gap-8">
          <div>
            <p className="text-xs text-gray-500 font-bold">主材价格波动</p>
            <p className="text-lg font-bold text-yellow-500">+15.4% ↑</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold">采购交期延迟</p>
            <p className="text-lg font-bold text-red-500">+7.2 天</p>
          </div>
          <div>
            <p className="text-xs text-gray-500 font-bold">物流运费指数</p>
            <p className="text-lg font-bold text-green-500">-2.1% ↓</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="flex border-b border-gray-100 px-6">
          {['风险监控', '风险传导', '阈值设置', '场景模拟'].map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTab(tab === '风险监控' ? 'monitor' : tab === '风险传导' ? 'propagate' : tab === '阈值设置' ? 'threshold' : 'simulate')}
              className={`px-6 py-4 text-sm font-medium relative ${
                (activeTab === 'monitor' && tab === '风险监控') || 
                (activeTab === 'propagate' && tab === '风险传导') ||
                (activeTab === 'threshold' && tab === '阈值设置') ||
                (activeTab === 'simulate' && tab === '场景模拟') ? 'text-blue-600' : 'text-gray-500'
              }`}
            >
              {tab}
              {activeTab === (tab === '风险监控' ? 'monitor' : tab === '风险传导' ? 'propagate' : tab === '阈值设置' ? 'threshold' : 'simulate') && (
                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600"></div>
              )}
            </button>
          ))}
        </div>

        <div className="p-6">
          {activeTab === 'monitor' && (
            <div className="grid grid-cols-12 gap-8">
              <div className="col-span-12 lg:col-span-7">
                <div ref={chartRef} className="w-full h-[400px]"></div>
              </div>
              <div className="col-span-12 lg:col-span-5 space-y-4">
                <h3 className="font-bold text-gray-800">实时风险触发日志</h3>
                <div className="space-y-3 max-h-[350px] overflow-auto pr-2 no-scrollbar">
                  {[
                    { time: '14:20:05', msg: '主材 [不锈钢] 价格触及预警阈值', level: 'warning' },
                    { time: '11:15:32', msg: '海运指数 [CCFI] 波动率异常偏离', level: 'info' },
                    { time: '09:05:11', msg: '华东前置仓良品率下降至 94.2%', level: 'emergency' },
                  ].map((log, idx) => (
                    <div key={idx} className={`p-3 rounded-lg border-l-4 ${log.level === 'emergency' ? 'bg-red-50 border-red-500' : log.level === 'warning' ? 'bg-yellow-50 border-yellow-500' : 'bg-blue-50 border-blue-500'}`}>
                      <p className="text-xs text-gray-400 font-mono">{log.time}</p>
                      <p className={`text-sm font-bold ${log.level === 'emergency' ? 'text-red-700' : log.level === 'warning' ? 'text-yellow-700' : 'text-blue-700'}`}>{log.msg}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'simulate' && (
            <div className="space-y-6">
              <div className="p-6 bg-slate-50 rounded-xl border border-dashed border-gray-300">
                <h3 className="font-bold text-gray-800 mb-4">极端场景压力测试</h3>
                <div className="flex flex-wrap gap-4 items-center">
                  <select className="px-4 py-2 border border-gray-200 rounded-lg text-sm min-w-[200px]">
                    <option>请选择预设场景...</option>
                    <option>运价大幅上涨 30%</option>
                    <option>采购交期突发延长 4周</option>
                    <option>核心原材料缺货断供</option>
                  </select>
                  <button 
                    onClick={() => {
                      setSimulationComplete(false);
                      setTimeout(() => setSimulationComplete(true), 1500);
                    }}
                    className="px-8 py-2 bg-slate-800 text-white rounded-lg font-bold shadow-lg hover:bg-black transition-all"
                  >
                    开始风险模拟
                  </button>
                </div>
              </div>

              {simulationComplete && (
                <div className="grid grid-cols-2 gap-6 animate-in slide-in-from-bottom-4 duration-500">
                  <div className="p-6 border border-gray-100 rounded-xl bg-white shadow-md">
                    <h4 className="font-bold text-red-600 mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-red-600 rounded"></span>
                      模拟对绩效影响 (无调整)
                    </h4>
                    <ul className="space-y-3">
                      <li className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">总成本变动</span>
                        <span className="font-bold text-red-500">+¥120,500 (+8.4%)</span>
                      </li>
                      <li className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">缺货风险</span>
                        <span className="font-bold text-red-500">↑ 高风险</span>
                      </li>
                    </ul>
                  </div>
                  <div className="p-6 border border-gray-100 rounded-xl bg-white shadow-md">
                    <h4 className="font-bold text-green-600 mb-4 flex items-center gap-2">
                      <span className="w-1.5 h-4 bg-green-600 rounded"></span>
                      建议调整方案效果
                    </h4>
                    <ul className="space-y-3">
                      <li className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">安全库存水平调整</span>
                        <span className="font-bold text-blue-600">+150 件</span>
                      </li>
                      <li className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">缓释后成本增加</span>
                        <span className="font-bold text-gray-700">¥42,000 (+2.9%)</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="fixed bottom-10 right-10 flex gap-4">
        <button 
          onClick={() => navigate('/decision')}
          className="px-10 py-3 bg-blue-600 text-white rounded-xl shadow-xl font-bold hover:bg-blue-700 transition-all transform hover:-translate-y-1"
        >
          生成最终决策落地方案 →
        </button>
      </div>
    </div>
  );
};

export default RiskPage;
