import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

export async function GET(request: NextRequest) {
  try {
    console.log('GET /api/users/child/all 호출됨');

    const url = new URL(request.url);
    const page = url.searchParams.get('page') || '1';
    const limit = url.searchParams.get('limit') || '12';

    console.log('요청 파라미터:', { page, limit });

    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    console.log('토큰 존재 여부:', !!token);
    if (token) {
      console.log('토큰 앞 10자리:', token.substring(0, 10));
    }

    const headers: Record<string, string> = {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    };

    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    console.log('요청 헤더:', headers);

    const backendResponse = await fetch(
      `https://api2.irang.us/users/child/all/${page}/${limit}`,
      {
        method: 'GET',
        headers,
        credentials: 'include',
      }
    );

    console.log('백엔드 응답 상태:', backendResponse.status);

    if (!backendResponse.ok) {
      const errorText = await backendResponse.text();
      console.error('백엔드 API 에러:', errorText);
      return NextResponse.json(
        {
          error: `백엔드 API 호출 실패: ${backendResponse.status}`,
          details: errorText,
        },
        { status: backendResponse.status }
      );
    }

    const result = await backendResponse.json();
    console.log('백엔드 성공 응답:', result);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error('프록시 API 오류:', error);
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
