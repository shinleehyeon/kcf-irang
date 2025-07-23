'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { User, Lock } from 'lucide-react';
import { toast } from 'sonner';

export default function LoginPage() {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!id || !password) {
      toast.error('모든 필드를 입력해주세요.');
      setIsLoading(false);
      return;
    }

    console.log('로그인 시도:', { id, mode: 'manager' });

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          id: id,
          password: password,
          mode: 'manager',
        }),
      });

      console.log('로그인 응답 상태:', response.status);

      if (!response.ok) {
        const errorData = await response.text();
        console.error('로그인 에러:', errorData);

        if (response.status === 401) {
          toast.error('아이디 또는 비밀번호가 잘못되었습니다.');
        } else {
          toast.error('로그인에 실패했습니다. 다시 시도해주세요.');
        }
        setIsLoading(false);
        return;
      }

      const result = await response.json();
      console.log('로그인 성공:', result);

      if (result.token || result.accessToken) {
        const token = result.token || result.accessToken;
        localStorage.setItem('authToken', token);
        console.log('토큰 저장됨:', token);
      }

      toast.success('로그인 성공!');
      router.push('/dashboard');
    } catch (error) {
      console.error('로그인 오류:', error);
      toast.error('네트워크 오류가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center bg-gradient-to-br to-indigo-100 min-h-screen p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <img
              src="/icon/logo.svg"
              alt="이랑 로고"
              className="h-10 mt-6 w-auto"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  parent.innerHTML =
                    '<h1 class="text-2xl font-bold text-gray-800">이랑 대시보드</h1>';
                }
              }}
            />
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label
                htmlFor="id"
                className="text-sm font-medium text-gray-700 flex items-center gap-2"
              >
                <User className="w-4 h-4" />
                아이디
              </label>
              <Input
                id="id"
                type="text"
                placeholder="아이디를 입력하세요"
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="w-full"
                required
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="password"
                className="text-sm font-medium text-gray-700 flex items-center gap-2"
              >
                <Lock className="w-4 h-4" />
                패스워드
              </label>
              <Input
                id="password"
                type="password"
                placeholder="패스워드를 입력하세요"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full"
                required
              />
            </div>

            <div className="text-center text-sm text-gray-500 py-2">
              관리자 로그인 모드
            </div>

            <Button
              type="submit"
              className="w-full bg-[#6B4DF0] hover:bg-[#6B4DF0]/90 text-white h-11 font-semibold"
              disabled={isLoading}
            >
              {isLoading ? '로그인 중...' : '로그인'}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-500">
              계정이 없으신가요?{' '}
              <a href="#" className="ml-2 text-[#6B4DF0] underline">
                관리자에게 문의하세요
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
