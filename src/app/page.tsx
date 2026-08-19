"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { seedMockAuth } from "@/shared/lib/mock/mockUser";

// 로그인 제거: 목 사용자 데이터를 주입하고 바로 홈으로 이동한다.
export default function RootPage() {
  const router = useRouter();

  useEffect(() => {
    seedMockAuth();
    router.replace("/home");
  }, [router]);

  return null;
}
