import React from 'react';

const ReportsHistory = ({ reports }) => {
  if (!reports || reports.length === 0) return <p>No reports generated yet.</p>;

  return (
    <div className="reports-history">
      <h3>Previously Generated Reports</h3>
      <table>
        <thead>
          <tr>
            <th>Report Date</th>
            <th>Date Range</th>
            <th>Total Revenue</th>
            <th>Total Orders</th>
          </tr>
        </thead>
        <tbody>
          {reports.map((report) => (
            <tr key={report._id}>
              <td>{new Date(report.reportDate).toLocaleString()}</td>
              <td>{new Date(report.startDate).toLocaleDateString()} - {new Date(report.endDate).toLocaleDateString()}</td>
              <td>${report.totalRevenue.toFixed(2)}</td>
              <td>{report.totalOrders}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ReportsHistory;
