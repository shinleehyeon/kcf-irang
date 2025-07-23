import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    console.log('POST /api/users/child 호출됨 (프록시)');

    const body = await request.json();
    console.log('요청 받은 데이터:', body);

    const authorization = request.headers.get('authorization');
    console.log('Authorization 헤더:', authorization);

    if (!authorization) {
      return NextResponse.json(
        { error: '인증 토큰이 필요합니다.' },
        { status: 401 }
      );
    }

    const backendResponse = await fetch('https://api2.irang.us/users/child', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: authorization,
      },
      body: JSON.stringify(body),
    });

    console.log('백엔드 응답 상태:', backendResponse.status);

    if (!backendResponse.ok) {
      const errorText = await backendResponse.text();
      console.error('백엔드 API 에러:', errorText);
      return NextResponse.json(
        { error: `백엔드 API 호출 실패: ${backendResponse.status}` },
        { status: backendResponse.status }
      );
    }

    const result = await backendResponse.json();
    console.log('백엔드 성공 응답:', result);

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('프록시 API 오류:', error);
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
