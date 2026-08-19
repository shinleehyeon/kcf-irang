'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { type Patient } from '@/widgets/patient-table/model/patient-data';

interface EditModalProps {
  patient: Patient | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedPatient: Patient) => void;
}

function getStepColor(step: number, isSelected: boolean) {
  if (isSelected) {
    switch (step) {
      case 1:
        return 'bg-blue-500 text-white border-blue-500';
      case 2:
        return 'bg-orange-500 text-white border-orange-500';
      case 3:
        return 'bg-green-500 text-white border-green-500';
      default:
        return 'bg-gray-500 text-white border-gray-500';
    }
  } else {
    switch (step) {
      case 1:
        return 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100';
      case 2:
        return 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100';
      case 3:
        return 'bg-green-50 text-green-700 border-green-200 hover:bg-green-100';
      default:
        return 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100';
    }
  }
}

export function EditPatientModal({
  patient,
  isOpen,
  onClose,
  onSave,
}: EditModalProps) {
  const [formData, setFormData] = useState<Patient | null>(null);

  useEffect(() => {
    if (patient && isOpen) {
      setFormData({ ...patient });
    }
  }, [patient, isOpen]);

  if (!isOpen || !patient || !formData) return null;

  const handleSave = () => {
    if (formData) {
      onSave(formData);
      onClose();
    }
  };

  const handleStepSelect = (step: 1 | 2 | 3) => {
    setFormData({ ...formData, currentStep: step });
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">환아 정보 수정</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="h-8 w-8 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                환아명
              </label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="환아명을 입력하세요"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">나이</label>
              <Input
                value={formData.age}
                onChange={(e) =>
                  setFormData({ ...formData, age: e.target.value })
                }
                placeholder="나이를 입력하세요"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                진단명
              </label>
              <Input
                value={formData.diagnosis}
                onChange={(e) =>
                  setFormData({ ...formData, diagnosis: e.target.value })
                }
                placeholder="진단명을 입력하세요"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                현재 단계
              </label>
              <div className="flex gap-3">
                {[1, 2, 3].map((step) => (
                  <Badge
                    key={step}
                    variant="outline"
                    className={`cursor-pointer transition-all duration-200 px-4 py-2 text-sm font-medium ${getStepColor(step, formData.currentStep === step)}`}
                    onClick={() => handleStepSelect(step as 1 | 2 | 3)}
                  >
                    {step}단계
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                보호자
              </label>
              <Input
                value={formData.guardian}
                onChange={(e) =>
                  setFormData({ ...formData, guardian: e.target.value })
                }
                placeholder="보호자명을 입력하세요"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                연락처
              </label>
              <Input
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="연락처를 입력하세요"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">주소</label>
            <Input
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              placeholder="주소를 입력하세요"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                생년월일
              </label>
              <Input
                value={formData.birthDate}
                onChange={(e) =>
                  setFormData({ ...formData, birthDate: e.target.value })
                }
                placeholder="생년월일을 입력하세요"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                마지막 훈련
              </label>
              <Input
                value={formData.lastSession}
                disabled
                className="w-full px-3 py-2 border border-gray-200 rounded-md bg-gray-50 text-gray-600 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">상태</label>
            <Input
              value={formData.status}
              disabled
              className="w-full px-3 py-2 border border-gray-200 rounded-md bg-gray-50 text-gray-600 cursor-not-allowed"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              특이사항
            </label>
            <textarea
              value={formData.notes || ''}
              onChange={(e) =>
                setFormData({ ...formData, notes: e.target.value })
              }
              placeholder="특이사항을 입력하세요"
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 p-6 border-t">
          <Button variant="outline" onClick={onClose}>
            취소
          </Button>
          <Button onClick={handleSave}>저장</Button>
        </div>
      </div>
    </div>
  );
}
