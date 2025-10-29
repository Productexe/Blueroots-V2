import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from '@/components/AppSidebar';
import ThemeToggle from '@/components/ThemeToggle';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ArrowLeft, Edit, Share2, Download, Calendar, DollarSign, Users, TrendingUp } from 'lucide-react';
import { useLocation, useRoute } from 'wouter';
import { mockCampaigns, mockDonors, mockDonationTrends } from '@/lib/mockData';
import DonationChart from '@/components/DonationChart';
import StatCard from '@/components/StatCard';

export default function CampaignDetail() {
  const [, setLocation] = useLocation();
  const [, params] = useRoute('/campaigns/:id');
  
  const style = {
    '--sidebar-width': '16rem',
    '--sidebar-width-icon': '3rem',
  };

  // TODO: remove mock functionality - fetch actual campaign data
  const campaign = mockCampaigns.find(c => c.id === params?.id);
  const campaignDonors = mockDonors.filter(d => d.campaignId === params?.id);

  if (!campaign) {
    return <div>Campaign not found</div>;
  }

  const progress = (campaign.raisedAmount / campaign.goalAmount) * 100;
  const daysLeft = Math.ceil((new Date(campaign.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  const averageDonation = campaign.raisedAmount / campaign.donorCount;

  const statusColors = {
    approved: 'bg-green-500/10 text-green-700 border-green-500/20',
    pending: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20',
    paused: 'bg-gray-500/10 text-gray-700 border-gray-500/20',
    rejected: 'bg-red-500/10 text-red-700 border-red-500/20',
    deleted: 'bg-red-500/10 text-red-700 border-red-500/20',
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar role="campaign_manager" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLocation('/campaigns')}
                data-testid="button-back"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-semibold">{campaign.title}</h1>
                <p className="text-sm text-muted-foreground">Campaign Details</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="outline" data-testid="button-share">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
              <Button variant="outline" data-testid="button-export">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Button onClick={() => setLocation(`/campaigns/edit/${campaign.id}`)} data-testid="button-edit">
                <Edit className="w-4 h-4 mr-2" />
                Edit Campaign
              </Button>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Campaign Header */}
              <Card className="overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  {campaign.imageUrl && (
                    <div className="w-full md:w-96 h-64">
                      <img
                        src={campaign.imageUrl}
                        alt={campaign.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex-1 p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <div className="flex items-center gap-3 mb-2">
                          <Badge variant="outline">{campaign.category}</Badge>
                          <Badge className={statusColors[campaign.status]}>
                            {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground">
                          Created on {new Date(campaign.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6">{campaign.description}</p>

                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span className="font-semibold text-2xl">${campaign.raisedAmount.toLocaleString()}</span>
                          <span className="text-muted-foreground">of ${campaign.goalAmount.toLocaleString()} goal</span>
                        </div>
                        <Progress value={progress} className="h-3" />
                      </div>

                      <div className="flex items-center gap-6 text-sm">
                        <div>
                          <span className="font-semibold">{campaign.donorCount}</span>
                          <span className="text-muted-foreground"> donors</span>
                        </div>
                        <div>
                          <span className="font-semibold">{Math.round(progress)}%</span>
                          <span className="text-muted-foreground"> of goal</span>
                        </div>
                        <div>
                          <span className="font-semibold">{daysLeft > 0 ? daysLeft : 0}</span>
                          <span className="text-muted-foreground"> days remaining</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  label="Total Raised"
                  value={`$${campaign.raisedAmount.toLocaleString()}`}
                  icon={DollarSign}
                />
                <StatCard
                  label="Total Donors"
                  value={campaign.donorCount.toLocaleString()}
                  icon={Users}
                />
                <StatCard
                  label="Average Donation"
                  value={`$${Math.round(averageDonation)}`}
                  icon={TrendingUp}
                />
                <StatCard
                  label="Days Remaining"
                  value={daysLeft > 0 ? daysLeft : 0}
                  icon={Calendar}
                />
              </div>

              {/* Donation Trends */}
              <DonationChart data={mockDonationTrends} />

              {/* Donors Table */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold">Donors ({campaignDonors.length})</h3>
                  <Button variant="outline" size="sm" data-testid="button-export-donors">
                    <Download className="w-4 h-4 mr-2" />
                    Export List
                  </Button>
                </div>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Donor Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                        <TableHead>Date</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {campaignDonors.length > 0 ? (
                        campaignDonors.map((donor) => (
                          <TableRow key={donor.id} data-testid={`row-donor-${donor.id}`}>
                            <TableCell className="font-medium">{donor.name}</TableCell>
                            <TableCell className="text-muted-foreground">{donor.email}</TableCell>
                            <TableCell className="text-right font-mono font-semibold">
                              ${donor.amount.toLocaleString()}
                            </TableCell>
                            <TableCell className="text-muted-foreground">
                              {new Date(donor.date).toLocaleDateString()}
                            </TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <TableRow>
                          <TableCell colSpan={4} className="text-center text-muted-foreground py-8">
                            No donors yet for this campaign
                          </TableCell>
                        </TableRow>
                      )}
                    </TableBody>
                  </Table>
                </div>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
