import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, LineChart, Line } from 'recharts';
import { BREED_GROWTH_DATA } from '../constants';

const BreedAnalytics: React.FC = React.memo(() => {
  return (
    <main className="p-4 md:p-6 pb-8 md:pb-6" aria-label="Breed Analytics">
      <h1 className="text-xl md:text-2xl font-bold text-gray-800 mb-6">Breed Growth & Profit Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        
        {/* Weight Comparison Chart */}
        <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-200 h-80 md:h-96 flex flex-col">
          <h3 className="text-base md:text-lg font-bold text-gray-700 mb-3 shrink-0">Weight Gain Comparison (grams)</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={BREED_GROWTH_DATA}
                margin={{ top: 10, right: 12, left: -12, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Bar dataKey="day7" fill="#8884d8" name="7 Days" />
                <Bar dataKey="day15" fill="#82ca9d" name="15 Days" />
                <Bar dataKey="day30" fill="#ffc658" name="30 Days" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Market Price Analysis */}
        <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm border border-gray-200 h-80 md:h-96 flex flex-col">
          <h3 className="text-base md:text-lg font-bold text-gray-700 mb-3 shrink-0">Market Price vs Demand (Normalized)</h3>
          <div className="flex-1 min-h-0">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={BREED_GROWTH_DATA}
                margin={{ top: 10, right: 12, left: -12, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: '12px' }} />
                <Line type="monotone" dataKey="price" stroke="#ff7300" name="Price (₹/kg)" strokeWidth={2} />
                <Line type="monotone" dataKey="demand" stroke="#387908" name="Demand Index (0-100)" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      <div className="mt-8 bg-yellow-50 p-4 md:p-6 rounded-xl border border-yellow-200">
        <h3 className="font-bold text-yellow-900 text-lg mb-4">💡 Strategy Insights</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <div>
                <h4 className="font-semibold text-yellow-800">Highest Profit: Aseel</h4>
                <p className="text-sm text-yellow-700">Slow growth but sells at ₹600/kg. Best for long term free-range.</p>
            </div>
            <div>
                <h4 className="font-semibold text-yellow-800">Fast Cash: Vanaraja</h4>
                <p className="text-sm text-yellow-700">Ready in 2.5 months. Good balance of weight and price.</p>
            </div>
            <div>
                <h4 className="font-semibold text-yellow-800">High Demand: Gavran</h4>
                <p className="text-sm text-yellow-700">Constant market demand. Easier to sell locally anytime.</p>
            </div>
        </div>
      </div>
    </main>
  );
});

export default BreedAnalytics;
