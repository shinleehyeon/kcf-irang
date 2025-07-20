'use client';

import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
} from 'recharts';

interface PatientPerformanceData {
  month: string;
  [key: string]: string | number;
}

interface ChartConfig {
  [key: string]: {
    label: string;
    color: string;
  };
}

interface MonthlyPerformanceChartProps {
  data: PatientPerformanceData[];
  chartConfig: ChartConfig;
}

export function MonthlyPerformanceChart({
  data,
  chartConfig,
}: MonthlyPerformanceChartProps) {
  const [selectedPatients, setSelectedPatients] = useState<string[]>(
    Object.keys(chartConfig)
  );

  const handlePatientSelect = (value: string) => {
    if (value === 'all') {
      setSelectedPatients(Object.keys(chartConfig));
    } else if (value === 'none') {
      setSelectedPatients([]);
    } else {
      setSelectedPatients([value]);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>환아별 월별 성과 추이</CardTitle>
        <CardDescription>각 환아의 최근 12개월 훈련 성과 변화</CardDescription>

        <div className="flex items-center gap-4 mt-4">
          <span className="text-sm font-medium">환아 선택:</span>
          <Select onValueChange={handlePatientSelect} defaultValue="all">
            <SelectTrigger className="w-48">
              <SelectValue placeholder="환아를 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체 환아</SelectItem>
              <SelectItem value="none">선택 해제</SelectItem>
              {Object.entries(chartConfig).map(([key, value]) => (
                <SelectItem key={key} value={key}>
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: value.color }}
                    />
                    {value.label}
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {selectedPatients.length > 0 &&
            selectedPatients.length < Object.keys(chartConfig).length && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                선택됨:
                {selectedPatients
                  .map((key) => chartConfig[key]?.label)
                  .join(', ')}
              </div>
            )}
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 20,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} interval={0} />
              <YAxis tick={{ fontSize: 12 }} domain={[0, 100]} />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              {Object.entries(chartConfig).map(([key, value]) => (
                <Area
                  key={key}
                  type="monotone"
                  dataKey={key}
                  stroke={
                    selectedPatients.includes(key) ? value.color : '#e5e7eb'
                  }
                  fill={
                    selectedPatients.includes(key) 
                      ? `${value.color}40` 
                      : '#e5e7eb20'
                  }
                  strokeWidth={selectedPatients.includes(key) ? 2 : 1}
                  name={value.label}
                  dot={false}
                  activeDot={
                    selectedPatients.includes(key)
                      ? {
                          r: 6,
                          fill: value.color,
                          strokeWidth: 2,
                          stroke: '#fff',
                        }
                      : {
                          r: 4,
                          fill: '#e5e7eb',
                          strokeWidth: 1,
                          stroke: '#fff',
                        }
                  }
                  connectNulls={false}
                />
              ))}
            </AreaChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
