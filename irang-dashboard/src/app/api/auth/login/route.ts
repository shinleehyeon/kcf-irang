import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    console.log('POST /api/auth/login 호출됨 (프록시)');

    const body = await request.json();
    console.log('로그인 요청 데이터:', body);

    const backendResponse = await fetch('https://api2.irang.us/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(body),
    });

    console.log('백엔드 로그인 응답 상태:', backendResponse.status);

    if (!backendResponse.ok) {
      const errorText = await backendResponse.text();
      console.error('백엔드 로그인 에러:', errorText);
      return NextResponse.json(
        { error: `로그인 실패: ${backendResponse.status}` },
        { status: backendResponse.status }
      );
    }

    const result = await backendResponse.json();
    console.log('백엔드 로그인 성공:', result);

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    console.error('프록시 로그인 오류:', error);
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
