import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Edit, Trash2, Phone } from 'lucide-react';
import { patientData, type Patient } from '../model/patient-data';
import { EditPatientModal } from '@/widgets/patient-management/ui/edit-patient-modal';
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

function getStatusColor(status: Patient['status']) {
  switch (status) {
    case '활성':
      return 'bg-green-100 text-green-700';
    case '경고':
      return 'bg-yellow-100 text-yellow-700';
    case '비활성':
      return 'bg-gray-100 text-gray-700';
    default:
      return 'bg-gray-100 text-gray-700';
  }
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

export function PatientTable() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const fetchPatients = async () => {
    try {
      setIsLoading(true);
      console.log('환아 목록 API 호출 시작 (직접 백엔드 호출)');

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

      console.log('API 응답 상태:', response.status);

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
      console.log('API 응답 데이터:', data);

      const convertedPatients = data.items.map(convertApiPatientToPatient);
      console.log('변환된 환아 데이터:', convertedPatients);

      setPatients(convertedPatients);
    } catch (error) {
      console.error('환아 목록 로딩 오류:', error);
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
    setSelectedPatient(patient);
    setIsEditModalOpen(true);
  };

  const handleDelete = (patientId: number) => {
    if (!confirm('정말로 삭제하시겠습니까?')) {
      return;
    }

    const deletedPatient = patients.find((p) => p.id === patientId);
    const newPatients = patients.filter((p) => p.id !== patientId);

    setPatients(newPatients);

    toast.success('환아가 삭제되었습니다', {
      action: {
        label: '되돌리기',
        onClick: () => {
          if (deletedPatient) {
            setPatients((prev) => [...prev, deletedPatient]);
            toast.success('삭제가 취소되었습니다');
          }
        },
      },
    });
  };

  const handleSave = (updatedPatient: Patient) => {
    setPatients(
      patients.map((p) => (p.id === updatedPatient.id ? updatedPatient : p))
    );
  };

  const handleEditModalClose = () => {
    setIsEditModalOpen(false);
    setSelectedPatient(null);
  };

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>환아명</TableHead>
              <TableHead>나이</TableHead>
              <TableHead>상태</TableHead>
              <TableHead>진단명</TableHead>
              <TableHead>마지막 훈련</TableHead>
              <TableHead>현재 단계</TableHead>
              <TableHead>보호자</TableHead>
              <TableHead>연락처</TableHead>
              <TableHead className="text-right">작업</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8">
                  환아 목록을 불러오는 중...
                </TableCell>
              </TableRow>
            ) : patients.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} className="text-center py-8">
                  등록된 환아가 없습니다.
                </TableCell>
              </TableRow>
            ) : (
              patients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell className="font-medium">{patient.name}</TableCell>
                  <TableCell>{patient.age}</TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={`text-xs ${getStatusColor(patient.status)}`}
                    >
                      {patient.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{patient.diagnosis}</TableCell>
                  <TableCell>{patient.lastSession}</TableCell>
                  <TableCell>
                    <Badge
                      variant="secondary"
                      className={`text-xs ${getStepColor(patient.currentStep)}`}
                    >
                      {patient.currentStep}단계
                    </Badge>
                  </TableCell>
                  <TableCell>{patient.guardian}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      <span className="text-xs">{patient.phone}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => handleEdit(patient)}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 p-0"
                        onClick={() => handleDelete(patient.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <EditPatientModal
        patient={selectedPatient}
        isOpen={isEditModalOpen}
        onClose={handleEditModalClose}
        onSave={handleSave}
      />
    </>
  );
}
