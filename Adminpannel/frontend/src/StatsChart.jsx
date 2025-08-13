import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { Book, User, Users, IndianRupee } from 'lucide-react'; // using lucide icons

const StatsChart = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchCounts = async () => {
      const [courses, users, enrollments, revenue] = await Promise.all([
        fetch('http://localhost:4400/count/all-course').then(res => res.json()),
        fetch('http://localhost:4400/count/all-user').then(res => res.json()),
        fetch('http://localhost:4400/count/all-enrollments').then(res => res.json()),
        fetch('http://localhost:4400/count/all-earnings').then(res => res.json()),
      ]);

      const chartData = [
        { name: 'Courses', value: courses[0]['count(*)'], icon: <Book className="w-4 h-4" /> },
        { name: 'Users', value: users[0]['count(*)'], icon: <User className="w-4 h-4" /> },
        { name: 'Enrollments', value: enrollments[0]['count(*)'], icon: <Users className="w-4 h-4" /> },
        { name: 'Revenue', value: revenue[0]['total_earnings'], icon: <IndianRupee className="w-4 h-4" /> },
      ];

      setData(chartData);
    };

    fetchCounts();
  }, []);

return (
  <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-5xl mx-auto">
    <h2 className="text-xl font-semibold mb-4">Platform Stats</h2>

    <div className="flex flex-col md:flex-row gap-4">
      {/* Left side: Chart */}
      <div className="flex-1">
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="value" radius={[10, 10, 0, 0]}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={`url(#color${index})`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Right side: Optional content (e.g. legends/icons) */}
      <div className="w-full md:w-1/3 flex flex-col justify-center gap-3">
        {data.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2 text-sm text-gray-600">
            {item.icon}
            <span className="font-medium">{item.name}:</span>
            <span className="font-semibold">{item.value}</span>
          </div>
        ))}
      </div>
    </div>

    {/* Gradients for bars */}
    <svg width="0" height="0">
      <defs>
        <linearGradient id="color0" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8} />
          <stop offset="95%" stopColor="#6366f1" stopOpacity={0.2} />
        </linearGradient>
        <linearGradient id="color1" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
          <stop offset="95%" stopColor="#10b981" stopOpacity={0.2} />
        </linearGradient>
        <linearGradient id="color2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8} />
          <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.2} />
        </linearGradient>
        <linearGradient id="color3" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8} />
          <stop offset="95%" stopColor="#ef4444" stopOpacity={0.2} />
        </linearGradient>
      </defs>
    </svg>
  </div>
  );
};

export default StatsChart;
