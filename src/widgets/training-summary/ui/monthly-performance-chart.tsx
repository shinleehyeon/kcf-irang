"use client"

import React, { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Legend, ResponsiveContainer } from 'recharts'

interface PatientPerformanceData {
  month: string
  [key: string]: string | number
}

interface ChartConfig {
  [key: string]: {
    label: string
    color: string
  }
}

interface MonthlyPerformanceChartProps {
  data: PatientPerformanceData[]
  chartConfig: ChartConfig
}

export function MonthlyPerformanceChart({ data, chartConfig }: MonthlyPerformanceChartProps) {
  const [selectedPatients, setSelectedPatients] = useState<string[]>(Object.keys(chartConfig))

  const handlePatientSelect = (patientKey: string, checked: boolean) => {
    if (checked) {
      setSelectedPatients(prev => [...prev, patientKey])
    } else {
      setSelectedPatients(prev => prev.filter(key => key !== patientKey))
    }
  }

  const allPatientsSelected = () => {
    setSelectedPatients(Object.keys(chartConfig))
  }

  const clearAllPatients = () => {
    setSelectedPatients([])
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>환아별 월별 성과 추이</CardTitle>
        <CardDescription>각 환아의 최근 12개월 훈련 성과 변화</CardDescription>
        
        {/* 환아 필터링 체크박스 */}
        <div className="space-y-3 mt-4">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">환아 선택:</span>
            <div className="flex gap-2">
              <button 
                onClick={allPatientsSelected}
                className="px-3 py-1 text-xs border border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 rounded-md transition-colors"
              >
                전체 선택
              </button>
              <button 
                onClick={clearAllPatients}
                className="px-3 py-1 text-xs border border-gray-300 text-gray-700 hover:border-gray-400 hover:bg-gray-50 rounded-md transition-colors"
              >
                전체 해제
              </button>
            </div>
          </div>
          <div className="flex flex-wrap gap-4">
            {Object.entries(chartConfig).map(([key, value]) => (
              <div key={key} className="flex items-center space-x-2">
                <Checkbox
                  id={key}
                  checked={selectedPatients.includes(key)}
                  onCheckedChange={(checked) => handlePatientSelect(key, checked as boolean)}
                />
                <label
                  htmlFor={key}
                  className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 flex items-center gap-2"
                >
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: value.color }}
                  />
                  {value.label}
                </label>
              </div>
            ))}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart 
              data={data}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 20,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="month" 
                tick={{ fontSize: 12 }}
                interval={0}
              />
              <YAxis 
                tick={{ fontSize: 12 }}
                domain={[0, 100]}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              {Object.entries(chartConfig).map(([key, value]) => (
                <Line 
                  key={key}
                  type="monotone" 
                  dataKey={key} 
                  stroke={selectedPatients.includes(key) ? value.color : "#e5e7eb"}
                  strokeWidth={selectedPatients.includes(key) ? 3 : 1}
                  name={value.label}
                  dot={selectedPatients.includes(key) ? 
                    { fill: value.color, strokeWidth: 2, r: 4 } : 
                    { fill: "#e5e7eb", strokeWidth: 1, r: 2 }
                  }
                  activeDot={selectedPatients.includes(key) ? { r: 6 } : { r: 3 }}
                  connectNulls={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
} 