'use client';

import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ChartContainer, ChartTooltip } from '@/components/ui/chart';
import { PieChart, Pie, Cell } from 'recharts';

interface StepDistributionData {
  step: string;
  count: number;
  percentage: number;
  color: string;
}

interface ChartConfig {
  [key: string]: {
    label: string;
    color: string;
  };
}

interface StepDistributionChartProps {
  data: StepDistributionData[];
  chartConfig: ChartConfig;
}

export function StepDistributionChart({
  data,
  chartConfig,
}: StepDistributionChartProps) {
  const totalPatients = data.reduce((sum, item) => sum + item.count, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle>단계별 환아 분포</CardTitle>
        <CardDescription>현재 각 단계별 환아 수 현황</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative">
          <ChartContainer config={chartConfig}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                dataKey="count"
                nameKey="step"
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <ChartTooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-white p-3 border rounded-lg shadow-lg">
                        <p className="font-medium">{data.step}</p>
                        <p className="text-sm text-muted-foreground">
                          {data.count}명 ({data.percentage}%)
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
            </PieChart>
          </ChartContainer>

          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold">{totalPatients}명</div>
              <div className="text-sm text-muted-foreground">총 환아</div>
            </div>
          </div>
        </div>

        <div className="flex justify-center gap-6 mt-4">
          {data.map((item) => (
            <div key={item.step} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-sm">
                {item.step} ({item.count}명)
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
