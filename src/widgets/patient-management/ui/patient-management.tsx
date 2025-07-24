'use client';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Search,
  Phone,
  Calendar,
  User,
  Heart,
  Clock,
  MapPin,
  FileText,
  Grid3X3,
  Table,
  Edit,
} from 'lucide-react';
import {
  patientData,
  type Patient,
} from '@/widgets/patient-table/model/patient-data';
import { PatientTable } from '@/widgets/patient-table';
import { EditPatientModal } from './edit-patient-modal';
import { toast } from 'sonner';

interface ApiPatient {
  uuid: string;
  parentId: string;
  parent: {
    uuid: string;
    id: string;
    name: string;
    role: string;
    phone: string;
    createdAt: string;
    updatedAt: string;
  };
  userId: string;
  name: string;
  birth: string;
  gender: string;
  address: string;
  diagnosis: string;
  trainStatus: string;
  currentTrainingStage: string;
  lastTrainingTime: string;
  trainingStartDate: string;
  trainingStopDate: string;
  trainingEndDate: string;
  note: string;
  createdAt: string;
  updatedAt: string;
}

interface ApiResponse {
  items: ApiPatient[];
  totalCount: number;
  currentPage: number;
  totalPages: number;
}

const convertApiPatientToPatient = (apiPatient: ApiPatient): Patient => {
  const birthYear = new Date(apiPatient.birth).getFullYear();
  const currentYear = new Date().getFullYear();
  const age = currentYear - birthYear;

  console.log('Patient Management - API 응답 원본 데이터:', apiPatient);

  const diagnosisList = [
    '자폐스펙트럼장애',
    '언어발달지연',
    'ADHD',
    '지적장애',
    '학습장애',
    '사회성 발달지연',
  ];

  const getDiagnosisById = (id: string) => {
    let hash = 0;
    for (let i = 0; i < id.length; i++) {
      const char = id.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash = hash & hash;
    }
    const index = Math.abs(hash) % diagnosisList.length;
    return diagnosisList[index];
  };

  return {
    id: parseInt(apiPatient.uuid) || Math.random(),
    name: apiPatient.name,
    age: `${age}세`,
    status: apiPatient.trainStatus === 'active' ? '활성' : '비활성',
    diagnosis:
      apiPatient.note &&
      apiPatient.note !== 'null' &&
      apiPatient.note.trim() !== ''
        ? apiPatient.note
        : getDiagnosisById(apiPatient.uuid),
    lastSession:
      apiPatient.lastTrainingTime && apiPatient.lastTrainingTime !== 'null'
        ? new Date(apiPatient.lastTrainingTime).toLocaleDateString()
        : apiPatient.trainingStartDate &&
            apiPatient.trainingStartDate !== 'null'
          ? new Date(apiPatient.trainingStartDate).toLocaleDateString()
          : '기록 없음',
    currentStep: (parseInt(apiPatient.currentTrainingStage) as 1 | 2 | 3) || 1,
    guardian: apiPatient.parent?.name || '보호자 정보 없음',
    phone: apiPatient.parent?.phone || '연락처 없음',
    address:
      apiPatient.address && apiPatient.address !== 'null'
        ? apiPatient.address
        : '주소 정보 없음',
    birthDate: apiPatient.birth,
    registrationDate: apiPatient.createdAt
      ? new Date(apiPatient.createdAt).toLocaleDateString()
      : '등록일 없음',
    notes: apiPatient.note,
  };
};

interface PatientCardProps {
  patient: Patient;
  onEdit: (patient: Patient) => void;
}

function getStepColor(step: Patient['currentStep']) {
  switch (step) {
    case 1:
      return 'bg-blue-100 text-blue-700';
    case 2:
      return 'bg-orange-100 text-orange-700';
    case 3:
      return 'bg-green-100 text-green-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
}

function PatientCard({ patient, onEdit }: PatientCardProps) {
  return (
    <Card className="transition-all duration-200 cursor-pointer relative group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 transition-transform duration-200">
              <AvatarImage src="" alt={patient.name} />
              <AvatarFallback>{patient.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold text-lg hover:text-blue-600 transition-colors duration-200">
                {patient.name}
              </h3>
              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                <User className="h-3 w-3" />
                <span>{patient.age}</span>
                <span>•</span>
                <span>{patient.diagnosis}</span>
              </div>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 h-8 w-8 p-0 hover:bg-blue-50"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(patient);
            }}
          >
            <Edit className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="flex items-center gap-2 text-sm group">
          <Heart className="h-4 w-4 text-pink-500 transition-transform duration-200" />
          <span className="text-muted-foreground">보호자:</span>
          <span className="font-medium text-muted-foreground">
            {patient.guardian}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm group">
          <Phone className="h-4 w-4 text-green-500 transition-transform duration-200" />
          <span className="text-muted-foreground">연락처:</span>
          <span className="font-medium text-muted-foreground">
            {patient.phone}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm group">
          <MapPin className="h-4 w-4 text-red-500 transition-transform duration-200" />
          <span className="text-muted-foreground">주소:</span>
          <span className="font-medium text-muted-foreground">
            {patient.address}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm group">
          <Calendar className="h-4 w-4 text-blue-500 transition-transform duration-200" />
          <span className="text-muted-foreground">생년월일:</span>
          <span className="font-medium text-muted-foreground">
            {patient.birthDate}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm group">
          <FileText className="h-4 w-4 text-purple-500 transition-transform duration-200" />
          <span className="text-muted-foreground">등록일:</span>
          <span className="font-medium text-muted-foreground">
            {patient.registrationDate}
          </span>
        </div>

        <div className="flex items-center gap-2 text-sm group">
          <Clock className="h-4 w-4 text-orange-500 transition-transform duration-200" />
          <span className="text-muted-foreground">마지막 훈련:</span>
          <span className="font-medium text-muted-foreground">
            {patient.lastSession}
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-muted-foreground">
              현재 단계:
            </span>
            <Badge
              variant="secondary"
              className={`text-xs ${getStepColor(patient.currentStep)}`}
            >
              {patient.currentStep}단계
            </Badge>
          </div>
        </div>

        {patient.notes && (
          <div className="p-3 bg-gray-50 rounded-lg text-sm transition-colors duration-200">
            <span className="text-muted-foreground font-medium">
              특이사항:{' '}
            </span>
            <span className="text-muted-foreground">{patient.notes}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function PatientManagement() {
  const [viewMode, setViewMode] = useState<'card' | 'table'>('table');
  const [editingPatient, setEditingPatient] = useState<Patient | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPatients = async () => {
    try {
      setIsLoading(true);
      console.log('Patient Management - 환아 목록 API 호출 시작');

      const response = await fetch(
        'https://api2.irang.us/users/child/all/1/50',
        {
          method: 'GET',
          headers: {
            Accept: 'application/json',
            'Content-Type': 'application/json',
          },
          credentials: 'include',
        }
      );

      console.log('Patient Management - API 응답 상태:', response.status);

      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('인증이 필요합니다. 로그인 후 다시 시도해주세요.');
        } else if (response.status === 403) {
          throw new Error('권한이 없습니다.');
        } else {
          throw new Error(`API 호출 실패: ${response.status}`);
        }
      }

      const data: ApiResponse = await response.json();
      console.log('Patient Management - API 응답 데이터:', data);

      const convertedPatients = data.items.map(convertApiPatientToPatient);
      console.log(
        'Patient Management - 변환된 환아 데이터:',
        convertedPatients
      );

      setPatients(convertedPatients);
    } catch (error) {
      console.error('Patient Management - 환아 목록 로딩 오류:', error);
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('환아 목록을 불러오는데 실패했습니다.');
      }
      setPatients(patientData);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchPatients();
  }, []);

  const handleEdit = (patient: Patient) => {
    setEditingPatient(patient);
    setIsModalOpen(true);
  };

  const handleSave = (updatedPatient: Patient) => {
    setPatients((prev) =>
      prev.map((p) => (p.id === updatedPatient.id ? updatedPatient : p))
    );
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingPatient(null);
  };

  return (
    <div className="flex flex-1 flex-col gap-6 p-6">
      <div className="flex flex-col gap-4">
        <div className="flex items-baseline gap-1">
          <h1 className="text-3xl font-bold">환아 정보 관리</h1>
          <span className="text-lg text-muted-foreground">
            {patients.length}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="환아 검색" className="pl-10" />
            </div>
          </div>

          <div className="flex items-center gap-1 border rounded-lg p-1 transition-colors duration-200">
            <Button
              variant={viewMode === 'table' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('table')}
              className="h-8 px-2 translate-all duration-200 "
            >
              <Table className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'card' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('card')}
              className="h-8 px-2 transition-all duration-200"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {viewMode === 'table' ? (
        <PatientTable />
      ) : isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="h-12 w-12 bg-gray-200 rounded-full"></div>
                    <div>
                      <div className="h-5 bg-gray-200 rounded w-20 mb-2"></div>
                      <div className="h-4 bg-gray-200 rounded w-32"></div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {[...Array(6)].map((_, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <div className="h-4 w-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded flex-1"></div>
                  </div>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : patients.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">등록된 환아가 없습니다.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {patients.map((patient) => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}

      <EditPatientModal
        patient={editingPatient}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
      />
    </div>
  );
}
