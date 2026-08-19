import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    console.log('POST /api/users/child 호출됨 (프록시)');

    const body = await request.json();
    console.log('요청 받은 데이터:', body);

    const authorization = request.headers.get('authorization');
    console.log('Authorization 헤더:', authorization);

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    };

    if (authorization) {
      headers['Authorization'] = authorization;
      console.log('Authorization 헤더를 백엔드로 전달합니다.');
    } else {
      console.log(
        'Authorization 헤더가 없습니다. 세션 기반 인증을 시도합니다.'
      );
    }

    const backendResponse = await fetch('https://api2.irang.us/users/child', {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });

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

    return NextResponse.json(result, { status: 201 });
  } catch (error) {
    console.error('프록시 API 오류:', error);
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    );
  }
}
