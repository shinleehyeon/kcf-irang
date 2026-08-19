'use client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useState } from 'react';
import { X, ChevronDownIcon } from 'lucide-react';
import { toast } from 'sonner';

interface GuardianFormData {
  name: string;
  guardianId: string;
  phone: string;
  address: string;
  birthDate: string;
  relationship: string;
}

interface AddGuardianModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (newGuardian: GuardianFormData) => void;
}

export function AddGuardianModal({
  isOpen,
  onClose,
  onAdd,
}: AddGuardianModalProps) {
  const [formData, setFormData] = useState<GuardianFormData>({
    name: '',
    guardianId: '',
    phone: '',
    address: '',
    birthDate: '',
    relationship: '',
  });
  const [birthDate, setBirthDate] = useState<Date>();
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.guardianId ||
      !formData.phone ||
      !formData.address ||
      !formData.birthDate ||
      !formData.relationship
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
      guardianId: '',
      phone: '',
      address: '',
      birthDate: '',
      relationship: '',
    });
    setBirthDate(undefined);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-xl font-semibold">보호자 등록</h2>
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
                보호자명 <span className="text-red-500">*</span>
              </label>
              <Input
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="보호자명을 입력하세요"
                required
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                보호자 ID <span className="text-red-500">*</span>
              </label>
              <Input
                value={formData.guardianId}
                onChange={(e) =>
                  setFormData({ ...formData, guardianId: e.target.value })
                }
                placeholder="보호자 ID를 입력하세요"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">
                연락처 <span className="text-red-500">*</span>
              </label>
              <Input
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="연락처를 입력하세요"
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
              관계 <span className="text-red-500">*</span>
            </label>
            <Select
              value={formData.relationship}
              onValueChange={(value) =>
                setFormData({ ...formData, relationship: value })
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="관계를 선택하세요" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="부">부</SelectItem>
                <SelectItem value="모">모</SelectItem>
                <SelectItem value="조부">조부</SelectItem>
                <SelectItem value="조모">조모</SelectItem>
                <SelectItem value="기타">기타</SelectItem>
              </SelectContent>
            </Select>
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
