import type { ChartData } from '@/api/asset_interfaces/metric/charts';

// Monthly Sales by Sales Rep (Line Chart Data)
export const monthlysalesData: ChartData = [
  { month: 'Feb', 'Alice Johnson': 15000, 'Bob Smith': 12000, 'Carol Davis': 18000, 'David Wilson': 14000, 'Emma Brown': 16000 },
  { month: 'Mar', 'Alice Johnson': 14000, 'Bob Smith': 15000, 'Carol Davis': 16000, 'David Wilson': 17000, 'Emma Brown': 13000 },
  { month: 'Apr', 'Alice Johnson': 16000, 'Bob Smith': 14000, 'Carol Davis': 15000, 'David Wilson': 16000, 'Emma Brown': 18000 },
  { month: 'May', 'Alice Johnson': 18000, 'Bob Smith': 16000, 'Carol Davis': 14000, 'David Wilson': 15000, 'Emma Brown': 17000 },
  { month: 'Jun', 'Alice Johnson': 17000, 'Bob Smith': 18000, 'Carol Davis': 16000, 'David Wilson': 14000, 'Emma Brown': 15000 },
  { month: 'Jul', 'Alice Johnson': 19000, 'Bob Smith': 17000, 'Carol Davis': 18000, 'David Wilson': 16000, 'Emma Brown': 14000 },
  { month: 'Aug', 'Alice Johnson': 16000, 'Bob Smith': 15000, 'Carol Davis': 17000, 'David Wilson': 18000, 'Emma Brown': 19000 },
  { month: 'Sep', 'Alice Johnson': 14000, 'Bob Smith': 16000, 'Carol Davis': 15000, 'David Wilson': 17000, 'Emma Brown': 18000 },
  { month: 'Oct', 'Alice Johnson': 22000, 'Bob Smith': 20000, 'Carol Davis': 19000, 'David Wilson': 21000, 'Emma Brown': 17000 },
  { month: 'Nov', 'Alice Johnson': 25000, 'Bob Smith': 24000, 'Carol Davis': 22000, 'David Wilson': 23000, 'Emma Brown': 20000 },
  { month: 'Dec', 'Alice Johnson': 28000, 'Bob Smith': 26000, 'Carol Davis': 25000, 'David Wilson': 24000, 'Emma Brown': 22000 },
  { month: 'Jan', 'Alice Johnson': 20000, 'Bob Smith': 18000, 'Carol Davis': 17000, 'David Wilson': 19000, 'Emma Brown': 16000 }
];

// Daily Sales by Brand (Bar Chart Data)
export const dailySalesData: ChartData = [
  { date: 'Jan 25', 'Brand A': 3500, 'Brand B': 2800, 'Brand C': 3200, 'Brand D': 2900, 'Brand E': 3100 },
  { date: 'Jan 26', 'Brand A': 4200, 'Brand B': 3600, 'Brand C': 3800, 'Brand D': 3400, 'Brand E': 3700 },
  { date: 'Jan 27', 'Brand A': 3800, 'Brand B': 3200, 'Brand C': 3500, 'Brand D': 3100, 'Brand E': 3300 },
  { date: 'Jan 28', 'Brand A': 4500, 'Brand B': 4000, 'Brand C': 4200, 'Brand D': 3900, 'Brand E': 4100 },
  { date: 'Jan 29', 'Brand A': 4800, 'Brand B': 4300, 'Brand C': 4600, 'Brand D': 4200, 'Brand E': 4400 },
  { date: 'Jan 30', 'Brand A': 5200, 'Brand B': 4700, 'Brand C': 5000, 'Brand D': 4600, 'Brand E': 4800 },
  { date: 'Jan 31', 'Brand A': 5800, 'Brand B': 5200, 'Brand C': 5500, 'Brand D': 5000, 'Brand E': 5300 }
];

// Total Sales by Product Category (Pie Chart Data)
export const productCategoryData: ChartData = [
  { category: 'Chocolate', sales: 125000 },
  { category: 'Sliced', sales: 98000 },
  { category: 'Smoothies', sales: 87000 },
  { category: 'Bread', sales: 76000 },
  { category: 'Dried', sales: 45000 }
];

// Cumulative Daily Revenue (Area/Line Chart Data)
export const cumulativeRevenueData: ChartData = [
  { day: 'Jan 1', revenue: 12000 },
  { day: 'Jan 2', revenue: 25000 },
  { day: 'Jan 3', revenue: 38000 },
  { day: 'Jan 4', revenue: 52000 },
  { day: 'Jan 5', revenue: 67000 },
  { day: 'Jan 6', revenue: 83000 },
  { day: 'Jan 7', revenue: 100000 },
  { day: 'Jan 8', revenue: 118000 },
  { day: 'Jan 9', revenue: 137000 },
  { day: 'Jan 10', revenue: 157000 },
  { day: 'Jan 11', revenue: 178000 },
  { day: 'Jan 12', revenue: 200000 },
  { day: 'Jan 13', revenue: 223000 },
  { day: 'Jan 14', revenue: 247000 },
  { day: 'Jan 15', revenue: 272000 },
  { day: 'Jan 16', revenue: 298000 },
  { day: 'Jan 17', revenue: 325000 },
  { day: 'Jan 18', revenue: 353000 },
  { day: 'Jan 19', revenue: 382000 },
  { day: 'Jan 20', revenue: 412000 },
  { day: 'Jan 21', revenue: 443000 },
  { day: 'Jan 22', revenue: 475000 },
  { day: 'Jan 23', revenue: 508000 },
  { day: 'Jan 24', revenue: 542000 },
  { day: 'Jan 25', revenue: 577000 },
  { day: 'Jan 26', revenue: 613000 },
  { day: 'Jan 27', revenue: 650000 },
  { day: 'Jan 28', revenue: 688000 },
  { day: 'Jan 29', revenue: 727000 },
  { day: 'Jan 30', revenue: 767000 },
  { day: 'Jan 31', revenue: 808000 }
];

// SKU Report Table Data
export const skuReportData: ChartData = [
  { SKU: 'SKU-0859', Product: 'Chiquita Cavendish', 'Total Sales': '$4,259' },
  { SKU: 'SKU-0973', Product: 'Dole Cavendish', 'Total Sales': '$4,227' },
  { SKU: 'SKU-0183', Product: 'Goya Plantain', 'Total Sales': '$4,165' },
  { SKU: 'SKU-1182', Product: "Frieda's Burro", 'Total Sales': '$4,054' },
  { SKU: 'SKU-1115', Product: 'Chiquita Plantain', 'Total Sales': '$3,822' },
  { SKU: 'SKU-0174', Product: 'Chiquita Lady Finger', 'Total Sales': '$3,801' },
  { SKU: 'SKU-0183', Product: 'Dole Red Banana', 'Total Sales': '$3,712' }
];
