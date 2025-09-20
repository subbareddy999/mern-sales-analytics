import React, { useState, useEffect } from 'react';
import DateRangePicker from './components/DatePicker';
import Dashboard from './components/Dashboard';
import ReportsHistory from './components/ReportsHistory';
import * as api from './services/api';
import './App.css';

function App() {
  const [reports, setReports] = useState([]);
  const [currentReport, setCurrentReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      setLoading(true);
      const { data } = await api.getReports();
      setReports(data);
      if (data.length > 0) {
        setCurrentReport(data[0]);
      }
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch reports.');
      setLoading(false);
    }
  };

  const handleGenerateReport = async (dateRange) => {
    try {
      setLoading(true);
      setError('');
      const { data } = await api.generateReport(dateRange);
      // Add the new report to the top of the list
      setReports(prev => [data, ...prev]);
      setCurrentReport(data);
      setLoading(false);
    } catch (err) {
      setError('Failed to generate report.');
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header>
        <h1>Sales Analytics Dashboard</h1>
      </header>
      <main>
        <DateRangePicker onGenerate={handleGenerateReport} />
        {loading && <p className="loading">Loading...</p>}
        {error && <p className="error">{error}</p>}

        <div className="content">
          <Dashboard report={currentReport} />
          <ReportsHistory reports={reports} />
        </div>
      </main>
    </div>
  );
}

export default App;
