"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  PieChart, 
  Pie, 
  Cell,
  LineChart,
  Line,
  Area,
  AreaChart
} from "recharts"
import { Users, TrendingUp, Target, Activity } from "lucide-react"

// 환아 단계별 분포 데이터
const stepDistribution = [
  { step: "1단계", count: 2, percentage: 40, color: "#60a5fa" }, // 미디엄 블루
  { step: "2단계", count: 2, percentage: 40, color: "#fb923c" }, // 미디엄 오렌지
  { step: "3단계", count: 1, percentage: 20, color: "#4ade80" }, // 미디엄 그린
]

// 월별 훈련 성과 데이터
const monthlyProgress = [
  { month: "1월", progress: 65, patients: 5 },
  { month: "2월", progress: 70, patients: 5 },
  { month: "3월", progress: 75, patients: 5 },
  { month: "4월", progress: 78, patients: 5 },
  { month: "5월", progress: 82, patients: 5 },
  { month: "6월", progress: 85, patients: 5 },
]

// 진단명별 환아 분포
const diagnosisDistribution = [
  { name: "자폐스펙트럼장애", value: 3, color: "#60a5fa", percentage: 60 },
  { name: "ADHD", value: 1, color: "#fb923c", percentage: 20 },
  { name: "언어발달지연", value: 1, color: "#4ade80", percentage: 20 },
]

// 주간 훈련 참여도
const weeklyParticipation = [
  { day: "월", participation: 85 },
  { day: "화", participation: 92 },
  { day: "수", participation: 78 },
  { day: "목", participation: 88 },
  { day: "금", participation: 95 },
  { day: "토", participation: 70 },
  { day: "일", participation: 65 },
]

const chartConfig = {
  step1: {
    label: "1단계",
    color: "#60a5fa", // 미디엄 블루
  },
  step2: {
    label: "2단계",
    color: "#fb923c", // 미디엄 오렌지
  },
  step3: {
    label: "3단계",
    color: "#4ade80", // 미디엄 그린
  },
  progress: {
    label: "진행률",
    color: "#a78bfa", // 미디엄 퍼플
  },
  participation: {
    label: "참여도",
    color: "#38bdf8", // 미디엄 스카이블루
  },
} satisfies ChartConfig

export function TrainingSummary() {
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

        {/* 월별 진행률 추이 */}
        <Card>
          <CardHeader>
            <CardTitle>월별 진행률 추이</CardTitle>
            <CardDescription>최근 6개월 평균 진행률 변화</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig}>
              <AreaChart data={monthlyProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Area 
                  type="monotone" 
                  dataKey="progress" 
                  stroke="#a78bfa" 
                  fill="#a78bfa" 
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* 주간 참여도 */}
        <Card>
          <CardHeader>
            <CardTitle>주간 훈련 참여도</CardTitle>
            <CardDescription>요일별 평균 참여도</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig}>
              <LineChart data={weeklyParticipation}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Line 
                  type="monotone" 
                  dataKey="participation" 
                  stroke="#38bdf8" 
                  strokeWidth={3}
                  dot={{ fill: "#38bdf8", strokeWidth: 2, r: 4 }}
                />
              </LineChart>
            </ChartContainer>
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