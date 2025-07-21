'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useState } from 'react';
import { X, ChevronDownIcon } from 'lucide-react';
import { toast } from 'sonner';

interface PatientFormData {
  name: string;
  guardian: string;
  phone: string;
  address: string;
  birthDate: string;
  diagnosis: string;
}

interface AddPatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newPatient: PatientFormData) => void;
}

export function AddPatientModal({
  isOpen,
  onClose,
  onAdd,
}: AddPatientModalProps) {
  const [formData, setFormData] = useState<PatientFormData>({
    name: '',
    guardian: '',
    phone: '',
    address: '',
    birthDate: '',
    diagnosis: '',
  });
  const [birthDate, setBirthDate] = useState<Date>();
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.guardian ||
      !formData.phone ||
      !formData.address ||
      !formData.birthDate ||
      !formData.diagnosis
    ) {
      toast.error('모든 필드를 입력해주세요.');
      return;
    }

    onAdd(formData);
    handleClose();
  };

  const handleClose = () => {
    setFormData({
      name: '',
      guardian: '',
      phone: '',
      address: '',
      birthDate: '',
      diagnosis: '',
    });
    setBirthDate(undefined);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">환아 등록</h2>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleClose}
            className="h-8 w-8 p-0"
          >
            <X className="h-4 w-4" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                환아 ID <span className="text-red-500">*</span>
              </label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="환아 ID를 입력하세요"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                보호자 ID <span className="text-red-500">*</span>
              </label>
              <Input
                value={formData.guardian}
                onChange={(e) =>
                  setFormData({ ...formData, guardian: e.target.value })
                }
                placeholder="보호자 ID을 입력하세요"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                환아 이름 <span className="text-red-500">*</span>
              </label>
              <Input
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="환아 이름을 입력하세요"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                생년월일 <span className="text-red-500">*</span>
              </label>
              <Popover
                open={isDatePickerOpen}
                onOpenChange={setIsDatePickerOpen}
              >
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-between font-normal"
                  >
                    {birthDate
                      ? birthDate.toLocaleDateString()
                      : '날짜를 선택하세요'}
                    <ChevronDownIcon className="h-4 w-4" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent
                  className="w-auto overflow-hidden p-0"
                  align="start"
                >
                  <Calendar
                    mode="single"
                    selected={birthDate}
                    captionLayout="dropdown"
                    onSelect={(date) => {
                      setBirthDate(date);
                      if (date) {
                        const formattedDate = date.toISOString().split('T')[0];
                        setFormData({ ...formData, birthDate: formattedDate });
                      }
                      setIsDatePickerOpen(false);
                    }}
                    disabled={(date) =>
                      date > new Date() || date < new Date('1900-01-01')
                    }
                  />
                </PopoverContent>
              </Popover>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              주소 <span className="text-red-500">*</span>
            </label>
            <Input
              value={formData.address}
              onChange={(e) =>
                setFormData({ ...formData, address: e.target.value })
              }
              placeholder="주소를 입력하세요"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">
              진단명 <span className="text-red-500">*</span>
            </label>
            <Input
              value={formData.diagnosis}
              onChange={(e) =>
                setFormData({ ...formData, diagnosis: e.target.value })
              }
              placeholder="진단명을 입력하세요"
              required
            />
          </div>

          <div className="flex items-center justify-end gap-3 pt-6 border-t">
            <Button type="button" variant="outline" onClick={handleClose}>
              취소
            </Button>
            <Button type="submit" className="bg-black hover:bg-black">
              등록
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
