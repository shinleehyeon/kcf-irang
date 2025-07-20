import { HomeHeader } from '@/widgets/home-header';
import { HomeDashboard } from '@/widgets/home-dashboard';

export function HomePage() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <HomeHeader />
      <HomeDashboard />
    </div>
  );
}
