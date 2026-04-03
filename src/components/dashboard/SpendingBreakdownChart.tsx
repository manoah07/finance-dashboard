import React, { useState, useCallback } from 'react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Sector,
} from 'recharts';
import type { PieProps } from 'recharts';
import Card from '../ui/Card';
import { useInsights } from '../../hooks/useInsights';
import { formatCurrency, formatPercentage } from '../../utils/formatters';
import EmptyState from '../ui/EmptyState';

/* -------------------- TYPES -------------------- */

interface CategorySpending {
  category: string;
  amount: number;
  percentage: number;
  color: string;
}

interface ActiveShapeProps {
  cx: number;
  cy: number;
  innerRadius: number;
  outerRadius: number;
  startAngle: number;
  endAngle: number;
  fill: string;
  payload: CategorySpending;
  value: number;
}

/* -------------------- CUSTOM PIE PROPS -------------------- */

type CustomPieProps = PieProps & {
  activeIndex?: number;
  activeShape?: (props: ActiveShapeProps) => React.ReactElement;
};

/* -------------------- ACTIVE SHAPE -------------------- */

const renderActiveShape = (props: ActiveShapeProps) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
    payload,
    value,
  } = props;

  return (
    <g>
      <text
        x={cx}
        y={cy - 8}
        textAnchor="middle"
        fill="currentColor"
        className="text-sm font-semibold"
      >
        {payload.category}
      </text>

      <text
        x={cx}
        y={cy + 14}
        textAnchor="middle"
        fill="#9ca3af"
        className="text-xs"
      >
        {formatCurrency(value)}
      </text>

      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />

      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius - 4}
        outerRadius={innerRadius - 1}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
      />
    </g>
  );
};

/* -------------------- COMPONENT -------------------- */

const SpendingBreakdownChart: React.FC = () => {
  const { categorySpending } = useInsights() as {
    categorySpending: CategorySpending[];
  };

  const [activeIndex, setActiveIndex] = useState<number>(0);

  const onPieEnter = useCallback((_: unknown, index: number) => {
    setActiveIndex(index);
  }, []);

  if (!categorySpending || categorySpending.length === 0) {
    return (
      <Card className="p-5">
        <EmptyState
          title="No spending data"
          message="Add expense transactions to see breakdown."
        />
      </Card>
    );
  }

  return (
    <Card className="p-5">
      <div className="mb-5">
        <h3 className="text-sm font-semibold text-gray-900 dark:text-white">
          Spending Breakdown
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
          Expenses by category
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-4">
        {/* CHART */}
        <div className="w-full lg:w-1/2 h-56">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                {...({
                  activeIndex,
                  activeShape: renderActiveShape,
                  data: categorySpending,
                  cx: '50%',
                  cy: '50%',
                  innerRadius: 55,
                  outerRadius: 80,
                  dataKey: 'amount',
                  onMouseEnter: onPieEnter,
                  strokeWidth: 2,
                  stroke: 'transparent',
                } as CustomPieProps)}
              >
                {categorySpending.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* LEGEND */}
        <div className="w-full lg:w-1/2 space-y-2 max-h-56 overflow-y-auto pr-1">
          {categorySpending.map((item) => (
            <div
              key={item.category}
              className="flex items-center justify-between gap-2 py-1.5"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-gray-700 dark:text-gray-300 truncate">
                  {item.category}
                </span>
              </div>

              <div className="flex items-center gap-3 flex-shrink-0">
                <span className="text-xs font-semibold text-gray-900 dark:text-white">
                  {formatCurrency(item.amount)}
                </span>
                <span className="text-[10px] text-gray-400 w-10 text-right">
                  {formatPercentage(item.percentage)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export default SpendingBreakdownChart;