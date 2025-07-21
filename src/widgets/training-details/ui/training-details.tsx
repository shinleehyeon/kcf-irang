'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Calendar, Clock, Target, TrendingUp, User, CheckCircle, XCircle } from 'lucide-react';
import {
  trainingSessionsData,
  TrainingSession,
} from '../model/training-session-data';

export function TrainingDetails() {
  const [selectedSession, setSelectedSession] = useState<TrainingSession | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<string>('all');

  const filteredSessions = selectedPatient === 'all' 
    ? trainingSessionsData 
    : trainingSessionsData.filter(session => session.patientId === selectedPatient);

  const handleSessionSelect = (sessionId: string) => {
    const session = trainingSessionsData.find(s => s.sessionId === sessionId);
    setSelectedSession(session || null);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStepColor = (step: number) => {
    switch (step) {
      case 1: return 'bg-blue-100 text-blue-800';
      case 2: return 'bg-purple-100 text-purple-800';
      case 3: return 'bg-indigo-100 text-indigo-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-4">
        <h1 className="text-3xl font-bold">훈련 내용 상세</h1>
        
        <div className="flex items-center gap-4">
          <span className="text-sm font-medium">환아 선택:</span>
          <Select onValueChange={setSelectedPatient} defaultValue="all">
            <SelectTrigger className="w-48">
              <SelectValue placeholder="환아를 선택하세요" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">전체 환아</SelectItem>
              <SelectItem value="P001">김○○</SelectItem>
              <SelectItem value="P002">박○○</SelectItem>
              <SelectItem value="P003">최○○</SelectItem>
              <SelectItem value="P004">홍○○</SelectItem>
              <SelectItem value="P005">정○○</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Target className="w-4 h-4" />
              총 세션 수
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{filteredSessions.length}회</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              평균 정확도
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(filteredSessions.reduce((acc, s) => acc + s.accuracy, 0) / filteredSessions.length)}%
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Clock className="w-4 h-4" />
              평균 반응 시간
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {(filteredSessions.reduce((acc, s) => acc + s.averageResponseTime, 0) / filteredSessions.length).toFixed(1)}초
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              평균 점수
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(filteredSessions.reduce((acc, s) => acc + s.sessionScore, 0) / filteredSessions.length)}점
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>훈련 세션 목록</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {filteredSessions.map((session) => (
                <div
                  key={session.sessionId}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedSession?.sessionId === session.sessionId
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => handleSessionSelect(session.sessionId)}
                >
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4" />
                      <span className="font-medium">{session.patientName}</span>
                      <Badge className={getStepColor(session.step)}>
                        {session.step}단계
                      </Badge>
                    </div>
                    <Badge className={getDifficultyColor(session.difficulty)}>
                      {session.difficulty}
                    </Badge>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-muted-foreground mb-2">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {session.date}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {session.startTime} - {session.endTime}
                    </div>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="text-sm">
                      정확도: <span className="font-medium">{session.accuracy}%</span>
                    </div>
                    <div className="text-sm">
                      점수: <span className="font-medium">{session.sessionScore}점</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>세션 상세 정보</CardTitle>
          </CardHeader>
          <CardContent>
            {selectedSession ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
                  <div>
                    <div className="text-sm text-muted-foreground">환아명</div>
                    <div className="font-medium">{selectedSession.patientName}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">세션 날짜</div>
                    <div className="font-medium">{selectedSession.date}</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">소요 시간</div>
                    <div className="font-medium">{selectedSession.duration}분</div>
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">난이도</div>
                    <Badge className={getDifficultyColor(selectedSession.difficulty)}>
                      {selectedSession.difficulty}
                    </Badge>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>정확도</span>
                      <span>{selectedSession.accuracy}%</span>
                    </div>
                    <Progress value={selectedSession.accuracy} />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">총 문제 수:</span>
                      <span className="ml-2 font-medium">{selectedSession.totalQuestions}개</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">정답 수:</span>
                      <span className="ml-2 font-medium">{selectedSession.correctAnswers}개</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">평균 반응시간:</span>
                      <span className="ml-2 font-medium">{selectedSession.averageResponseTime}초</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">세션 점수:</span>
                      <span className="ml-2 font-medium">{selectedSession.sessionScore}점</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 bg-blue-50 rounded-lg">
                  <div className="text-sm font-medium text-blue-900 mb-1">담당자 노트</div>
                  <div className="text-sm text-blue-800">{selectedSession.notes}</div>
                </div>

                <div className="space-y-2">
                  <div className="font-medium">문제별 상세 결과</div>
                  <div className="space-y-2 max-h-60 overflow-y-auto">
                    {selectedSession.questionDetails.map((question, index) => (
                      <div key={question.questionId} className="p-3 border rounded-lg">
                        <div className="flex justify-between items-start mb-2">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">Q{index + 1}</span>
                            <Badge variant="outline" className="text-xs">
                              {question.questionType}
                            </Badge>
                            {question.isCorrect ? (
                              <CheckCircle className="w-4 h-4 text-green-500" />
                            ) : (
                              <XCircle className="w-4 h-4 text-red-500" />
                            )}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {question.responseTime}초
                          </div>
                        </div>
                        <div className="text-sm text-gray-700 mb-1">
                          {question.question}
                        </div>
                        <div className="text-xs space-y-1">
                          <div>
                            <span className="text-muted-foreground">정답:</span>
                            <span className="ml-1">{question.correctAnswer}</span>
                          </div>
                          <div>
                            <span className="text-muted-foreground">환아 답변:</span>
                            <span className={`ml-1 ${question.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                              {question.userAnswer}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center text-muted-foreground py-8">
                세션을 선택하면 상세 정보가 표시됩니다
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 