"use client";

import { useEffect } from "react";
import { seedMockAuth } from "./mockUser";

// 앱이 마운트될 때 목 사용자 정보를 localStorage 에 주입한다.
// 어떤 경로로 진입하더라도 로그인 없이 동작하도록 보장한다.
export const MockAuthBootstrap = () => {
  useEffect(() => {
    seedMockAuth();
  }, []);

  return null;
};
