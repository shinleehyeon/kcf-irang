"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { Badge } from "@/components/ui/badge"
import { 
  BarChart, 
  Bar, 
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
  { step: "1단계", count: 2, percentage: 40 },
  { step: "2단계", count: 2, percentage: 40 },
  { step: "3단계", count: 1, percentage: 20 },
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

// 상태별 환아 분포
const statusDistribution = [
  { name: "활성", value: 3, color: "#10b981" },
  { name: "경고", value: 1, color: "#f59e0b" },
  { name: "비활성", value: 1, color: "#6b7280" },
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
    color: "#3b82f6",
  },
  step2: {
    label: "2단계",
    color: "#f97316",
  },
  step3: {
    label: "3단계",
    color: "#10b981",
  },
  progress: {
    label: "진행률",
    color: "#8b5cf6",
  },
  participation: {
    label: "참여도",
    color: "#06b6d4",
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
            <ChartContainer config={chartConfig}>
              <BarChart data={stepDistribution}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="step" />
                <YAxis />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" fill="#3b82f6" radius={4} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        {/* 상태별 분포 */}
        <Card>
          <CardHeader>
            <CardTitle>상태별 환아 분포</CardTitle>
            <CardDescription>환아들의 현재 상태 분포</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig}>
              <PieChart>
                <Pie
                  data={statusDistribution}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}명`}
                >
                  {statusDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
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
                  stroke="#8b5cf6" 
                  fill="#8b5cf6" 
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
                  stroke="#06b6d4" 
                  strokeWidth={3}
                  dot={{ fill: "#06b6d4", strokeWidth: 2, r: 4 }}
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