// 로그인 없이 앱을 사용하기 위한 목(mock) 사용자 데이터.
// 로그인 페이지를 제거하고, 이 데이터를 localStorage 에 주입해 사용한다.

export interface MockUserInfo {
  id: string;
  name: string;
  role: string;
}

export const MOCK_USER_INFO: MockUserInfo = {
  id: "mock-child-uuid-0001",
  name: "김도담",
  role: "child",
};

export const MOCK_AUTH_TOKEN = "mock-auth-token";

// localStorage 에 목 사용자 정보를 주입한다. (이미 있으면 덮어쓰지 않음)
export const seedMockAuth = () => {
  if (typeof window === "undefined") return;

  if (!localStorage.getItem("userInfo")) {
    localStorage.setItem("userInfo", JSON.stringify(MOCK_USER_INFO));
  }
  if (!localStorage.getItem("authToken")) {
    localStorage.setItem("authToken", MOCK_AUTH_TOKEN);
  }
};
