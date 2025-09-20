import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api/analytics' });

export const generateReport = (dateRange) => API.post('/generate-report', dateRange);
export const getReports = () => API.get('/reports');
