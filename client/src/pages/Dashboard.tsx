import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from '@/components/AppSidebar';
import StatCard from '@/components/StatCard';
import DonationChart from '@/components/DonationChart';
import DonorTable from '@/components/DonorTable';
import ThemeToggle from '@/components/ThemeToggle';
import { DollarSign, Users, TrendingUp, Calendar } from 'lucide-react';
import { mockCampaignManagerStats, mockDonationTrends, mockDonors } from '@/lib/mockData';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

export default function Dashboard() {
  const style = {
    '--sidebar-width': '16rem',
    '--sidebar-width-icon': '3rem',
  };

  const stats = mockCampaignManagerStats;

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar role="campaign_manager" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 p-4 border-b">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-2xl font-semibold">Dashboard</h1>
                <p className="text-sm text-muted-foreground">Welcome back! Here's your campaign overview</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="outline" data-testid="button-export">
                <Download className="w-4 h-4 mr-2" />
                Export Report
              </Button>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  label="Total Raised"
                  value={`$${stats.totalDonations.toLocaleString()}`}
                  icon={DollarSign}
                  trend={{ value: 12.5, positive: true }}
                />
                <StatCard
                  label="Total Donors"
                  value={stats.donorCount.toLocaleString()}
                  icon={Users}
                  trend={{ value: 8.2, positive: true }}
                />
                <StatCard
                  label="Average Donation"
                  value={`$${stats.averageDonation}`}
                  icon={TrendingUp}
                />
                {stats.daysRemaining && (
                  <StatCard
                    label="Days Remaining"
                    value={stats.daysRemaining}
                    icon={Calendar}
                  />
                )}
              </div>

              <DonationChart data={mockDonationTrends} />

              <DonorTable donors={mockDonors} />
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
