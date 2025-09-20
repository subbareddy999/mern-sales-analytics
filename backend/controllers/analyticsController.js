import AnalyticsReport from '../models/AnalyticsReport.js';
import Order from '../models/Order.js';

export const generateReport = async (req, res) => {
  const { startDate, endDate } = req.body;

  if (!startDate || !endDate) {
    return res.status(400).json({ message: 'Start date and end date are required.' });
  }

  const start = new Date(startDate);
  const end = new Date(endDate);

  try {
    const pipeline = [
      // 1. Filter orders by date range
      { $match: { orderDate: { $gte: start, $lte: end } } },

      // 2. Lookup product and customer details
      { $lookup: { from: 'products', localField: 'productId', foreignField: '_id', as: 'product' } },
      { $lookup: { from: 'customers', localField: 'customerId', foreignField: '_id', as: 'customer' } },

      // 3. Deconstruct the arrays from lookup
      { $unwind: '$product' },
      { $unwind: '$customer' },

      // 4. Use $facet to run multiple aggregation pipelines in parallel
      {
        $facet: {
          // Pipeline for general stats
          generalStats: [
            {
              $group: {
                _id: null,
                totalRevenue: { $sum: '$totalPrice' },
                totalOrders: { $sum: 1 },
                avgOrderValue: { $avg: '$totalPrice' },
              },
            },
          ],
          // Pipeline for top selling products
          topProducts: [
            { $group: { _id: '$product', totalSold: { $sum: '$quantity' } } },
            { $sort: { totalSold: -1 } },
            { $limit: 5 },
            { $project: { product: '$_id', totalSold: 1, _id: 0 } },
          ],
          // Pipeline for top customers
          topCustomers: [
            { $group: { _id: '$customer', totalSpent: { $sum: '$totalPrice' } } },
            { $sort: { totalSpent: -1 } },
            { $limit: 5 },
            { $project: { customer: '$_id', totalSpent: 1, _id: 0 } },
          ],
          // Pipeline for region-wise sales
          regionWiseStats: [
            { $group: { _id: '$customer.region', totalRevenue: { $sum: '$totalPrice' } } },
            { $project: { region: '$_id', totalRevenue: 1, _id: 0 } },
          ],
          // Pipeline for category-wise sales
          categoryWiseStats: [
            { $group: { _id: '$product.category', totalRevenue: { $sum: '$totalPrice' } } },
            { $project: { category: '$_id', totalRevenue: 1, _id: 0 } },
          ],
        },
      },
    ];

    const results = await Order.aggregate(pipeline);

    // Extract results from the facet stage
    const stats = results[0];
    const general = stats.generalStats[0] || { totalRevenue: 0, totalOrders: 0, avgOrderValue: 0 };

    const reportData = {
      startDate: start,
      endDate: end,
      totalRevenue: general.totalRevenue,
      totalOrders: general.totalOrders,
      avgOrderValue: general.avgOrderValue,
      topProducts: stats.topProducts,
      topCustomers: stats.topCustomers,
      regionWiseStats: stats.regionWiseStats,
      categoryWiseStats: stats.categoryWiseStats,
    };

    // Save the new report to the database
    const newReport = new AnalyticsReport(reportData);
    await newReport.save();

    res.status(201).json(newReport);
  } catch (error) {
    console.error('Error generating report:', error);
    res.status(500).json({ message: 'Server error' });
  }
};


export const getReports = async (req, res) => {
    try {
        const reports = await AnalyticsReport.find().sort({ createdAt: -1 }).populate('topProducts.product').populate('topCustomers.customer');
        res.status(200).json(reports);
    } catch (error) {
        res.status(500).json({ message: 'Server error' });
    }
};
