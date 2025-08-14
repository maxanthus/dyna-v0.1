'use client';

import React from 'react';
import { BusterChart } from '@/components/ui/charts/BusterChart';
import { ChartType } from '@/api/asset_interfaces/metric/charts';
import type { BarAndLineAxis, PieChartAxis, ScatterAxis, ComboChartAxis } from '@/api/asset_interfaces/metric/charts';
import { AppPageLayout } from '@/components/ui/layouts';
import { 
  monthlysalesData, 
  dailySalesData, 
  productCategoryData, 
  cumulativeRevenueData, 
  skuReportData 
} from './mockData';

const CompanyKPIsHeader: React.FC = () => {
  return (
    <div className="px-6 py-4">
      <h1 className="text-2xl font-semibold text-gray-900">Company KPIs</h1>
      <p className="text-sm text-gray-600">A quick overview of our key metrics and performance indicators.</p>
    </div>
  );
};

export const CompanyKPIsDashboard: React.FC = () => {
  // Axis configurations for different chart types
  const monthlyLineAxis: BarAndLineAxis = {
    x: ['month'],
    y: ['Alice Johnson', 'Bob Smith', 'Carol Davis', 'David Wilson', 'Emma Brown'],
    category: []
  };

  const dailyBarAxis: BarAndLineAxis = {
    x: ['date'],
    y: ['Brand A', 'Brand B', 'Brand C', 'Brand D', 'Brand E'],
    category: []
  };

  const pieAxis: PieChartAxis = {
    x: ['category'],
    y: ['sales']
  };

  const cumulativeLineAxis: BarAndLineAxis = {
    x: ['day'],
    y: ['revenue'],
    category: []
  };

  // Default axis configurations for required props
  const defaultScatterAxis: ScatterAxis = {
    x: [''],
    y: [''],
    size: [],
    category: []
  };

  const defaultComboAxis: ComboChartAxis = {
    x: [''],
    y: [''],
    category: []
  };

  return (
    <AppPageLayout header={<CompanyKPIsHeader />} scrollable={true}>

      {/* Dashboard Content */}
      <div className="flex-1 p-6 overflow-auto">
        <div className="grid grid-cols-12 gap-6">
          {/* Monthly Sales by Sales Rep - Line Chart */}
          <div className="col-span-6 bg-white rounded-lg border p-4">
            <div className="mb-4">
              <h3 className="text-lg font-medium text-gray-900">Monthly Sales by Sales Rep</h3>
              <p className="text-sm text-gray-500">Last 12 months • make a line chart of my monthly sales broken down by...</p>
            </div>
            <div className="h-64">
              <BusterChart
                data={monthlysalesData}
                selectedChartType={ChartType.Line}
                barAndLineAxis={monthlyLineAxis}
                pieChartAxis={pieAxis}
                scatterAxis={defaultScatterAxis}
                comboChartAxis={defaultComboAxis}
                metricColumnId=""
                animate={true}
                readOnly={true}
              />
            </div>
          </div>

          {/* Daily Sales by Brand - Bar Chart */}
          <div className="col-span-6 bg-white rounded-lg border p-4">
            <div className="mb-4">
              <h3 className="text-lg font-medium text-gray-900">Daily Sales by Brand</h3>
              <p className="text-sm text-gray-500">Last 30 days • show me our daily sales, broken down by brand</p>
            </div>
            <div className="h-64">
              <BusterChart
                data={dailySalesData}
                selectedChartType={ChartType.Bar}
                barAndLineAxis={dailyBarAxis}
                pieChartAxis={pieAxis}
                scatterAxis={defaultScatterAxis}
                comboChartAxis={defaultComboAxis}
                metricColumnId=""
                animate={true}
                readOnly={true}
              />
            </div>
          </div>

          {/* Total Sales by Product Category - Pie Chart */}
          <div className="col-span-4 bg-white rounded-lg border p-4">
            <div className="mb-4">
              <h3 className="text-lg font-medium text-gray-900">Total Sales by Product Category</h3>
              <p className="text-sm text-gray-500">Last 30 days • break down our total sales for...</p>
            </div>
            <div className="h-64">
              <BusterChart
                data={productCategoryData}
                selectedChartType={ChartType.Pie}
                barAndLineAxis={monthlyLineAxis}
                pieChartAxis={pieAxis}
                scatterAxis={defaultScatterAxis}
                comboChartAxis={defaultComboAxis}
                metricColumnId=""
                animate={true}
                readOnly={true}
              />
            </div>
          </div>

          {/* Cumulative Daily Revenue - Area Chart */}
          <div className="col-span-4 bg-white rounded-lg border p-4">
            <div className="mb-4">
              <h3 className="text-lg font-medium text-gray-900">Cumulative Daily Revenue</h3>
              <p className="text-sm text-gray-500">Jan 1 - Jan 31 • show me our cumulative reve...</p>
            </div>
            <div className="h-64">
              <BusterChart
                data={cumulativeRevenueData}
                selectedChartType={ChartType.Line}
                barAndLineAxis={cumulativeLineAxis}
                pieChartAxis={pieAxis}
                scatterAxis={defaultScatterAxis}
                comboChartAxis={defaultComboAxis}
                metricColumnId=""
                animate={true}
                readOnly={true}
              />
            </div>
          </div>

          {/* SKU Report: Total Sales & Percent Growth - Table */}
          <div className="col-span-4 bg-white rounded-lg border p-4">
            <div className="mb-4">
              <h3 className="text-lg font-medium text-gray-900">SKU Report: Total Sales & Percent Growth</h3>
              <p className="text-sm text-gray-500">Last 30 days • create a report of our total sal...</p>
            </div>
            <div className="h-64">
              <BusterChart
                data={skuReportData}
                selectedChartType={ChartType.Table}
                barAndLineAxis={monthlyLineAxis}
                pieChartAxis={pieAxis}
                scatterAxis={defaultScatterAxis}
                comboChartAxis={defaultComboAxis}
                metricColumnId=""
                animate={true}
                readOnly={true}
              />
            </div>
          </div>
        </div>

        {/* Add Content Button */}
        <div className="mt-6 flex justify-center">
          <button type="button" className="inline-flex items-center px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            Add content
          </button>
        </div>
      </div>
    </AppPageLayout>
  );
};