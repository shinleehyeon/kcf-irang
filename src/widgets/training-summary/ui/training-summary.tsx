"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line,
  Legend,
  ResponsiveContainer
} from "recharts"
import { Users, TrendingUp, Target, Activity } from "lucide-react"
import { useState } from "react"

// 환아 단계별 분포 데이터
const stepDistribution = [
  { step: "1단계", count: 2, percentage: 40, color: "#60a5fa" }, // 미디엄 블루
  { step: "2단계", count: 2, percentage: 40, color: "#fb923c" }, // 미디엄 오렌지
  { step: "3단계", count: 1, percentage: 20, color: "#4ade80" }, // 미디엄 그린
]

// 진단명별 환아 분포
const diagnosisDistribution = [
  { name: "자폐스펙트럼장애", value: 3, color: "#60a5fa", percentage: 60 },
  { name: "ADHD", value: 1, color: "#fb923c", percentage: 20 },
  { name: "언어발달지연", value: 1, color: "#4ade80", percentage: 20 },
]

// 환아별 월별 성과 추이 데이터
const patientMonthlyPerformance = [
  { 
    month: "1월", 
    김환아: 75, 
    홍환아: 85, 
    박환아: 92, 
    최환아: 68, 
    정환아: 42 
  },
  { 
    month: "2월", 
    김환아: 78, 
    홍환아: 82, 
    박환아: 94, 
    최환아: 71, 
    정환아: 45 
  },
  { 
    month: "3월", 
    김환아: 81, 
    홍환아: 59, 
    박환아: 89, 
    최환아: 69, 
    정환아: 48 
  },
  { 
    month: "4월", 
    김환아: 83, 
    홍환아: 35, 
    박환아: 91, 
    최환아: 65, 
    정환아: 44 
  },
  { 
    month: "5월", 
    김환아: 86, 
    홍환아: 62, 
    박환아: 88, 
    최환아: 62, 
    정환아: 51 
  },
  { 
    month: "6월", 
    김환아: 84, 
    홍환아: 69, 
    박환아: 85, 
    최환아: 64, 
    정환아: 55 
  },
  { 
    month: "7월", 
    김환아: 87, 
    홍환아: 66, 
    박환아: 82, 
    최환아: 67, 
    정환아: 52 
  },
  { 
    month: "8월", 
    김환아: 89, 
    홍환아: 63, 
    박환아: 79, 
    최환아: 70, 
    정환아: 58 
  },
  { 
    month: "9월", 
    김환아: 91, 
    홍환아: 60, 
    박환아: 81, 
    최환아: 73, 
    정환아: 61 
  },
  { 
    month: "10월", 
    김환아: 94, 
    홍환아: 58, 
    박환아: 84, 
    최환아: 76, 
    정환아: 59 
  },
  { 
    month: "11월", 
    김환아: 92, 
    홍환아: 55, 
    박환아: 87, 
    최환아: 78, 
    정환아: 63 
  },
  { 
    month: "12월", 
    김환아: 95, 
    홍환아: 52, 
    박환아: 90, 
    최환아: 80, 
    정환아: 65 
  },
]

const chartConfig = {
  김환아: {
    label: "김○○",
    color: "#60a5fa", // 미디엄 블루
  },
  홍환아: {
    label: "홍○○", 
    color: "#fb923c", // 미디엄 오렌지
  },
  박환아: {
    label: "박○○",
    color: "#4ade80", // 미디엄 그린
  },
  최환아: {
    label: "최○○",
    color: "#a78bfa", // 미디엄 퍼플
  },
  정환아: {
    label: "정○○",
    color: "#38bdf8", // 미디엄 스카이블루
  },
} satisfies ChartConfig

export function TrainingSummary() {
  const [selectedPatients, setSelectedPatients] = useState<string[]>(Object.keys(chartConfig))

  const handlePatientSelect = (patient: string, checked: boolean) => {
    setSelectedPatients(prev => {
      if (checked) {
        return [...prev, patient]
      } else {
        return prev.filter(p => p !== patient)
      }
    })
    }

  const allPatientsSelected = () => {
    setSelectedPatients(Object.keys(chartConfig))
  }

  const clearAllPatients = () => {
    setSelectedPatients([])
  }

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      {/* 헤더 */}
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold">종합 요약</h1>
        <p className="text-muted-foreground">환아별 훈련 성과와 통계를 한눈에 확인하세요</p>
      </div>

      {/* 요약 카드들 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">총 환아 수</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5명</div>
            <p className="text-xs text-muted-foreground">
              전월 대비 +2명
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">평균 진행률</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">85%</div>
            <p className="text-xs text-muted-foreground">
              전월 대비 +12%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">활성 환아</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3명</div>
            <p className="text-xs text-muted-foreground">
              전체의 60%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">주간 참여도</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">81%</div>
            <p className="text-xs text-muted-foreground">
              지난주 대비 +5%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* 환아별 월별 성과 추이 - 가로로 긴 차트 */}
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
                data={patientMonthlyPerformance}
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

      {/* 차트들 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 단계별 분포 */}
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
                    data={stepDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    dataKey="count"
                    nameKey="step"
                  >
                    {stepDistribution.map((entry, index) => (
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
              
              {/* 중앙 총합 표시 */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold">5명</div>
                  <div className="text-sm text-muted-foreground">총 환아</div>
                </div>
              </div>
            </div>
            
            {/* 범례 */}
            <div className="flex justify-center gap-6 mt-4">
              {stepDistribution.map((item) => (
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

        {/* 진단명별 분포 */}
        <Card>
          <CardHeader>
            <CardTitle>진단명별 환아 분포</CardTitle>
            <CardDescription>환아들의 현재 진단명별 분포</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig}>
              <PieChart>
                <Pie
                  data={diagnosisDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ value }) => `${value}명`}
                >
                  {diagnosisDistribution.map((entry, index) => (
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
            
            {/* 범례 */}
            <div className="flex flex-col gap-2 mt-4">
              {diagnosisDistribution.map((item) => (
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
      </div>

      {/* 추가 정보 섹션 */}
      <Card>
        <CardHeader>
          <CardTitle>주요 성과 지표</CardTitle>
          <CardDescription>이번 달 주요 성과와 개선점</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex flex-col space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  개선
                </Badge>
                <span className="text-sm font-medium">참여도 증가</span>
              </div>
              <p className="text-sm text-muted-foreground">
                평균 참여도가 지난달 대비 15% 증가했습니다.
              </p>
            </div>
            
            <div className="flex flex-col space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  진전
                </Badge>
                <span className="text-sm font-medium">단계 진급</span>
              </div>
              <p className="text-sm text-muted-foreground">
                2명의 환아가 다음 단계로 진급했습니다.
              </p>
            </div>
            
            <div className="flex flex-col space-y-2">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">
                  주의
                </Badge>
                <span className="text-sm font-medium">관찰 필요</span>
              </div>
              <p className="text-sm text-muted-foreground">
                1명의 환아가 경고 상태로 특별 관리가 필요합니다.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
} 