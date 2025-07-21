import { Home, Users, FileText, Settings } from 'lucide-react';

export const sidebarData = {
  home: {
    title: '홈',
    url: '/dashboard',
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
      ],
    },
    {
      
      title: '기타',
      url: '/misc',
      icon: Settings,
      items: [
        {
          title: '공지사항',
          url: '/misc/notices',
        },
        {
          title: '알림발송',
          url: '/misc/notifications',
        },
      ],
    },
  ],
};
