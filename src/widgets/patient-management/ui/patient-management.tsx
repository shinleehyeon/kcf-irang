'use client';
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
import { useState } from 'react';
import {
  patientData,
  type Patient,
} from '@/widgets/patient-table/model/patient-data';
import { PatientTable } from '@/widgets/patient-table';
import { EditPatientModal } from './edit-patient-modal';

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
    <Card className="transition-all duration-200 hover:shadow-lg hover:scale-[1.01] cursor-pointer relative group">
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
  const [patients, setPatients] = useState(patientData);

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
              className="h-8 px-2 translate-all duration-200 hover:scale-105"
            >
              <Table className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'card' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('card')}
              className="h-8 px-2 transition-all duration-200 hover:scale-105"
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {viewMode === 'table' ? (
        <PatientTable />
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
