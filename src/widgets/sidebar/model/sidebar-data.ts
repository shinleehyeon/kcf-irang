import { Home, Users, FileText } from 'lucide-react';

export const sidebarData = {
  home: {
    title: '홈',
    url: '/',
    icon: Home,
  },
  navMain: [
    {
      title: '환아',
      url: '/patient',
      icon: Users,
      items: [
        {
          title: '환아 상세 정보',
          url: '/patient/list',
        },
        {
          title: '환아 정보 관리',
          url: '/patient/manage',
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: '훈련 상세',
      url: '/training',
      icon: FileText,
      items: [
        {
          title: '종합 요약',
          url: '/training/summary',
        },
        {
          title: '단계별 요약',
          url: '/training/steps',
        },
        {
          title: '훈련 내용 상세',
          url: '/training/details',
        },
      ],
    },
  ],
};
