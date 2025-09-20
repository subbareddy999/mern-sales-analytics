import mongoose from 'mongoose';

const AnalyticsReportSchema = new mongoose.Schema({
  reportDate: { type: Date, default: Date.now },
  startDate: { type: Date, required: true },
  endDate: { type: Date, required: true },
  totalOrders: { type: Number, required: true },
  totalRevenue: { type: Number, required: true },
  avgOrderValue: { type: Number, required: true },
  topProducts: [{
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    totalSold: Number,
  }],
  topCustomers: [{
    customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer' },
    totalSpent: Number,
  }],
  regionWiseStats: [{
    region: String,
    totalRevenue: Number,
  }],
  categoryWiseStats: [{
    category: String,
    totalRevenue: Number,
  }],
}, { timestamps: true });

export default mongoose.model('AnalyticsReport', AnalyticsReportSchema);
