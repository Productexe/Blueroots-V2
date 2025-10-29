import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from '@/components/AppSidebar';
import CampaignCard from '@/components/CampaignCard';
import ThemeToggle from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';
import { mockCampaigns } from '@/lib/mockData';
import { useLocation } from 'wouter';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

export default function Campaigns() {
  const [, setLocation] = useLocation();
  const style = {
    '--sidebar-width': '16rem',
    '--sidebar-width-icon': '3rem',
  };

  // TODO: remove mock functionality - get actual KYC status
  const kycApproved = true;

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar role="campaign_manager" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 p-4 border-b">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-2xl font-semibold">My Campaigns</h1>
                <p className="text-sm text-muted-foreground">Manage your fundraising campaigns</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button
                onClick={() => setLocation('/campaigns/new')}
                disabled={!kycApproved}
                data-testid="button-create-campaign"
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Campaign
              </Button>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto space-y-6">
              {!kycApproved && (
                <Alert>
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Complete your KYC verification to create campaigns.{' '}
                    <button
                      className="text-primary hover:underline font-medium"
                      onClick={() => setLocation('/kyc')}
                    >
                      Start KYC verification
                    </button>
                  </AlertDescription>
                </Alert>
              )}

              {mockCampaigns.map((campaign) => (
                <CampaignCard
                  key={campaign.id}
                  campaign={campaign}
                  onEdit={(id) => setLocation(`/campaigns/edit/${id}`)}
                  onTogglePause={(id) => console.log('Toggle pause:', id)}
                  onDelete={(id) => console.log('Delete:', id)}
                  onView={(id) => setLocation(`/campaigns/${id}`)}
                />
              ))}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
