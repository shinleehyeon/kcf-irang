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

interface DiagnosisDistributionData {
  name: string;
  value: number;
  percentage: number;
  color: string;
}

interface ChartConfig {
  [key: string]: {
    label: string;
    color: string;
  };
}

interface DiagnosisDistributionChartProps {
  data: DiagnosisDistributionData[];
  chartConfig: ChartConfig;
}

export function DiagnosisDistributionChart({
  data,
  chartConfig,
}: DiagnosisDistributionChartProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>진단명별 환아 분포</CardTitle>
        <CardDescription>환아들의 현재 진단명별 분포</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={80}
              dataKey="value"
              label={({ value }) => `${value}명`}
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
                      <p className="font-medium">{data.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {data.value}명 ({data.percentage}%)
                      </p>
                    </div>
                  );
                }
                return null;
              }}
            />
          </PieChart>
        </ChartContainer>

        <div className="flex flex-col gap-2 mt-4">
          {data.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm">{item.name}</span>
              </div>
              <span className="text-sm font-medium text-muted-foreground">
                {item.value}명 ({item.percentage}%)
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
