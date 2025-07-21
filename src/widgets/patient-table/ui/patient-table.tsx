import { useState } from 'react';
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
  const [patients, setPatients] = useState<Patient[]>(patientData);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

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
            {patients.map((patient) => (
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
            ))}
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
