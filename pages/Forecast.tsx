
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const ForecastPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState('analysis');
  const [isForecasting, setIsForecasting] = useState(false);
  const [forecastComplete, setForecastComplete] = useState(false);
  const navigate = useNavigate();
  const chartRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (chartRef.current) {
      const chart = (window as any).echarts.init(chartRef.current);
      const option = {
        title: { text: activeTab === 'analysis' ? '销售需求特征分析 (12个月)' : '未来13周需求预测趋势' },
        tooltip: { trigger: 'axis' },
        legend: { bottom: 0 },
        xAxis: { type: 'category', data: activeTab === 'analysis' ? ['24-Q1', '24-Q2', '24-Q3', '24-Q4'] : ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8', 'W9', 'W10', 'W11', 'W12', 'W13'] },
        yAxis: { type: 'value' },
        series: [
          {
            name: '预测值',
            type: 'line',
            smooth: true,
            data: activeTab === 'analysis' ? [1200, 1500, 1100, 1800] : [1250, 1300, 1280, 1400, 1550, 1600, 1480, 1500, 1620, 1700, 1850, 1900, 2000],
            itemStyle: { color: '#1677ff' },
            areaStyle: { color: 'rgba(22, 119, 255, 0.1)' }
          }
        ]
      };
      chart.setOption(option);
      window.addEventListener('resize', () => chart.resize());
      return () => chart.dispose();
    }
  }, [activeTab]);

  const handleStartForecast = () => {
    setIsForecasting(true);
    setTimeout(() => {
      setIsForecasting(false);
      setForecastComplete(true);
      setActiveTab('forecast');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-2">
        <div className="flex gap-1">
          <button
            onClick={() => setActiveTab('analysis')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${activeTab === 'analysis' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:bg-slate-50'}`}
          >
            需求特征分析
          </button>
          <button
            onClick={() => setActiveTab('forecast')}
            className={`flex-1 py-3 text-sm font-bold rounded-lg transition-all ${activeTab === 'forecast' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500 hover:bg-slate-50'}`}
          >
            13周需求预测结果
          </button>
        </div>
      </div>

      <div className="grid grid-cols-12 gap-6">
        {/* Left: Configuration & Summary */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-4">预测模型配置</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">选择算法模型</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 p-3 border border-blue-100 bg-blue-50 rounded-lg cursor-pointer">
                    <input type="radio" name="model" defaultChecked />
                    <span className="text-sm font-medium text-blue-700">Att-LSTM-XGBoost 集成模型</span>
                  </label>
                  <label className="flex items-center gap-3 p-3 border border-gray-100 rounded-lg cursor-pointer hover:bg-slate-50">
                    <input type="radio" name="model" />
                    <span className="text-sm text-gray-600">脉冲随机微分方程模型</span>
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">置信区间</label>
                <select className="w-full p-2 border border-gray-200 rounded-lg text-sm bg-white">
                  <option>90% (标准)</option>
                  <option>95% (高可靠)</option>
                  <option>99% (极高可靠)</option>
                </select>
              </div>
              <button
                onClick={handleStartForecast}
                disabled={isForecasting}
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold shadow-lg hover:bg-blue-700 disabled:opacity-50 transition-all"
              >
                {isForecasting ? '模型实时运算中...' : '生成需求预测结果'}
              </button>
            </div>
          </div>

          <div className="bg-slate-900 text-white p-6 rounded-xl shadow-xl">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
              预测模型评价指标
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-3 bg-white/10 rounded-lg">
                <p className="text-xs text-gray-400">RMSE (均方根误差)</p>
                <p className="text-xl font-bold text-blue-300">85.23</p>
              </div>
              <div className="p-3 bg-white/10 rounded-lg">
                <p className="text-xs text-gray-400">R² (决定系数)</p>
                <p className="text-xl font-bold text-blue-300">0.92</p>
              </div>
              <div className="p-3 bg-white/10 rounded-lg">
                <p className="text-xs text-gray-400">MAPE (平均百分比误差)</p>
                <p className="text-xl font-bold text-blue-300">5.4%</p>
              </div>
              <div className="p-3 bg-white/10 rounded-lg">
                <p className="text-xs text-gray-400">偏差 (Bias)</p>
                <p className="text-xl font-bold text-blue-300">-1.2%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Charts & Table */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <div ref={chartRef} className="w-full h-[400px]"></div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-gray-100 flex justify-between items-center">
              <span className="font-bold text-gray-700">预测数值详情表</span>
              <button className="text-blue-600 text-sm font-medium hover:underline">导出为 CSV</button>
            </div>
            <div className="max-h-[300px] overflow-auto">
              <table className="w-full text-sm text-left border-collapse">
                <thead className="sticky top-0 bg-white shadow-sm">
                  <tr>
                    <th className="px-6 py-3 font-semibold text-gray-500">周次</th>
                    <th className="px-6 py-3 font-semibold text-gray-500">仓库名称</th>
                    <th className="px-6 py-3 font-semibold text-gray-500">预测需求 (件)</th>
                    <th className="px-6 py-3 font-semibold text-gray-500">置信区间 [下, 上]</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {[1, 2, 3, 4, 5, 6].map(week => (
                    <tr key={week} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-bold text-blue-600">Week {week}</td>
                      <td className="px-6 py-4">中央仓-全渠道</td>
                      <td className="px-6 py-4 font-semibold">{1200 + week * 50}</td>
                      <td className="px-6 py-4 text-gray-400">[{1100 + week * 50}, {1300 + week * 50}]</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <div className="fixed bottom-10 right-10">
        <button 
          onClick={() => navigate('/optimize')}
          className={`px-10 py-3 bg-blue-600 text-white rounded-xl shadow-xl font-bold hover:bg-blue-700 transition-all transform hover:-translate-y-1 ${!forecastComplete ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={!forecastComplete}
        >
          进入库存优化决策 →
        </button>
      </div>
    </div>
  );
};

export default ForecastPage;
