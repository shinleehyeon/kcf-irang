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

    const clearCookie = (name: string) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    };
    
    clearCookie('id');
    clearCookie('name');
    clearCookie('role');
    console.log('기존 쿠키 클리어 완료');

    console.log('로그인 시도:', { id, mode: 'doctor' });
    try {
      const response = await fetch('https://api2.irang.us/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include',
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
      console.log('응답 구조 상세:', JSON.stringify(result, null, 2));
      console.log('result.token:', result.token);
      console.log('result.accessToken:', result.accessToken);
      console.log('result.access_token:', result.access_token);
      console.log('모든 키들:', Object.keys(result));

      // 기존 쿠키 삭제 함수
      const deleteCookie = (name: string) => {
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/`;
      };

      // 쿠키 설정 함수
      const setCookie = (name: string, value: string, days: number = 7) => {
        const expires = new Date();
        expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
        document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/`;
      };

      // 기존 쿠키들 삭제
      console.log('기존 쿠키 삭제 시작');
      deleteCookie('id');
      deleteCookie('name');
      deleteCookie('role');
      deleteCookie('token');
      deleteCookie('auth-token');
      console.log('기존 쿠키 삭제 완료');

      // 새 사용자 정보로 쿠키 설정
      if (result.id) {
        setCookie('id', result.id);
        console.log('쿠키에 id 저장:', result.id);
      }
      
      if (result.name) {
        setCookie('name', result.name);
        console.log('쿠키에 name 저장:', result.name);
      }
      
      if (result.role) {
        setCookie('role', result.role);
        console.log('쿠키에 role 저장:', result.role);
      }

      let token = null;
      if (result.token) {
        token = result.token;
      } else if (result.accessToken) {
        token = result.accessToken;
      } else if (result.access_token) {
        token = result.access_token;
      } else if (result.authToken) {
        token = result.authToken;
      } else if (result.jwt) {
        token = result.jwt;
      }

      console.log('추출된 토큰:', token);

      if (token) {
        // localStorage에 토큰 저장
        localStorage.setItem('authToken', token);
        console.log('localStorage에 토큰 저장됨:', token);
        
        // 쿠키에도 토큰 저장
        setCookie('token', token);
        console.log('쿠키에 토큰 저장됨:', token);
        
        console.log('localStorage 확인:', localStorage.getItem('authToken'));
      } else {
        console.warn('토큰을 찾을 수 없습니다. 응답:', result);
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
              의료진 로그인 모드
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
