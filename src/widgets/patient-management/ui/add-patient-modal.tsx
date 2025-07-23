'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { useState } from 'react';
import { X, ChevronDownIcon } from 'lucide-react';
import { toast } from 'sonner';

interface PatientFormData {
  userId: string;
  parentId: string;
  name: string;
  birth: string;
  address: string;
  diagnosis: string;
  gender: string;
}

interface ApiPatientResponse {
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

interface AddPatientModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newPatient: ApiPatientResponse) => void;
}

export function AddPatientModal({
  isOpen,
  onClose,
  onAdd,
}: AddPatientModalProps) {
  const [formData, setFormData] = useState<PatientFormData>({
    userId: '',
    parentId: '',
    name: '',
    birth: '',
    address: '',
    diagnosis: '',
    gender: '',
  });
  const [birthDate, setBirthDate] = useState<Date>();
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getCookie = (name: string): string | null => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      return parts.pop()?.split(';').shift() || null;
    }
    return null;
  };

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.userId ||
      !formData.parentId ||
      !formData.name ||
      !formData.birth ||
      !formData.address ||
      !formData.diagnosis ||
      !formData.gender
    ) {
      toast.error('모든 필드를 입력해주세요.');
      return;
    }

    setIsSubmitting(true);

    console.log('환아 등록 요청 데이터:', formData);

    console.log('모든 쿠키:', document.cookie);
    const userId = getCookie('id');
    const userRole = getCookie('role');
    console.log('읽어온 사용자 ID:', userId);
    console.log('읽어온 사용자 Role:', userRole);

    if (!userId) {
      toast.error('로그인이 필요합니다.');
      window.location.href = '/login';
      return;
    }

    if (userRole !== 'doctor') {
      toast.error(
        `환아 등록은 의료진만 가능합니다. 현재 role: ${userRole || 'undefined'}`
      );
      return;
    }

    try {
      const response = await fetch('https://api2.irang.us/users/child', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      console.log('API 응답 상태:', response.status);

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API 에러 응답:', errorText);

        if (response.status === 401) {
          throw new Error('인증이 필요합니다. 로그인 후 다시 시도해주세요.');
        } else if (response.status === 403) {
          throw new Error('권한이 없습니다.');
        } else {
          throw new Error(`환아 등록에 실패했습니다. 상태: ${response.status}`);
        }
      }

      const result = await response.json();
      console.log('API 성공 응답:', result);

      toast.success('환아가 성공적으로 등록되었습니다!');
      onAdd(result);
      handleClose();
    } catch (error) {
      console.error('환아 등록 오류:', error);
      if (error instanceof TypeError && error.message.includes('fetch')) {
        toast.error(
          '네트워크 오류가 발생했습니다. 인터넷 연결을 확인해주세요.'
        );
      } else if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error('환아 등록에 실패했습니다. 다시 시도해주세요.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setFormData({
      userId: '',
      parentId: '',
      name: '',
      birth: '',
      address: '',
      diagnosis: '',
      gender: '',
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
                value={formData.userId}
                onChange={(e) =>
                  setFormData({ ...formData, userId: e.target.value })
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
                value={formData.parentId}
                onChange={(e) =>
                  setFormData({ ...formData, parentId: e.target.value })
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
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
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
                        setFormData({ ...formData, birth: formattedDate });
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

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                성별 <span className="text-red-500">*</span>
              </label>
              <Select
                onValueChange={(value) =>
                  setFormData({ ...formData, gender: value })
                }
                value={formData.gender}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="성별을 선택하세요" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">남</SelectItem>
                  <SelectItem value="female">여</SelectItem>
                </SelectContent>
              </Select>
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
            <Button
              type="submit"
              className="bg-black hover:bg-black"
              disabled={isSubmitting}
            >
              {isSubmitting ? '등록 중...' : '등록'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
