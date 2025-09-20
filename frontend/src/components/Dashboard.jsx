import React from 'react';
import ReactECharts from 'echarts-for-react';

const Dashboard = ({ report }) => {
  if (!report) return <p>Select a date range and generate a report to see analytics.</p>;

  const getOption = (title, data, keyName, valueName) => ({
    title: { text: title, left: 'center' },
    tooltip: { trigger: 'item' },
    series: [
      {
        type: 'pie',
        radius: '50%',
        data: data.map(item => ({ name: item[keyName], value: item[valueName] })),
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  });

  return (
    <div className="dashboard">
      <h3>Analytics for {new Date(report.startDate).toLocaleDateString()} - {new Date(report.endDate).toLocaleDateString()}</h3>
      <div className="metrics">
        <div className="card"><h4>Total Revenue</h4><p>${report.totalRevenue.toFixed(2)}</p></div>
        <div className="card"><h4>Total Orders</h4><p>{report.totalOrders}</p></div>
        <div className="card"><h4>Avg. Order Value</h4><p>${report.avgOrderValue.toFixed(2)}</p></div>
      </div>
      <div className="charts">
        <ReactECharts option={getOption('Category-wise Sales', report.categoryWiseStats, 'category', 'totalRevenue')} />
        <ReactECharts option={getOption('Region-wise Sales', report.regionWiseStats, 'region', 'totalRevenue')} />
      </div>
    </div>
  );
};

export default Dashboard;
