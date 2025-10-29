import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Share2, DollarSign, Users, Calendar } from 'lucide-react';
import { useRoute } from 'wouter';
import { mockCampaigns, mockDonors } from '@/lib/mockData';
import StatCard from '@/components/StatCard';
import ThemeToggle from '@/components/ThemeToggle';

export default function PublicCampaign() {
  const [, params] = useRoute('/share/:id');
  
  // TODO: remove mock functionality - fetch actual campaign data
  const campaign = mockCampaigns.find(c => c.id === params?.id);
  const campaignDonors = mockDonors.filter(d => d.campaignId === params?.id);

  if (!campaign) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-muted/30">
        <Card className="p-8 text-center">
          <h1 className="text-2xl font-semibold mb-2">Campaign Not Found</h1>
          <p className="text-muted-foreground">This campaign doesn't exist or has been removed.</p>
        </Card>
      </div>
    );
  }

  const progress = (campaign.raisedAmount / campaign.goalAmount) * 100;
  const daysLeft = Math.ceil((new Date(campaign.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  const averageDonation = campaign.raisedAmount / campaign.donorCount;

  return (
    <div className="min-h-screen bg-muted/30">
      {/* Header */}
      <header className="bg-background border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">B</span>
            </div>
            <span className="font-bold text-xl">Blueroots</span>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button data-testid="button-donate">
              <DollarSign className="w-4 h-4 mr-2" />
              Donate Now
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Campaign Header */}
          <Card className="overflow-hidden">
            <div className="flex flex-col md:flex-row">
              {campaign.imageUrl && (
                <div className="w-full md:w-96 h-64 relative">
                  <img
                    src={campaign.imageUrl}
                    alt={campaign.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/20" />
                </div>
              )}
              <div className="flex-1 p-6">
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h1 className="text-3xl font-bold mb-2">{campaign.title}</h1>
                    <div className="flex items-center gap-3 mb-2">
                      <Badge variant="outline">{campaign.category}</Badge>
                      <span className="text-sm text-muted-foreground">
                        by {campaign.managerName}
                      </span>
                    </div>
                  </div>
                  <Button variant="outline" size="icon" data-testid="button-share" className="hover-elevate active-elevate-2">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>

                <p className="text-muted-foreground mb-6">{campaign.description}</p>

                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between gap-4 text-sm mb-2">
                      <span className="font-semibold text-2xl" data-testid="text-raised-amount">${campaign.raisedAmount.toLocaleString()}</span>
                      <span className="text-muted-foreground" data-testid="text-goal-amount">of ${campaign.goalAmount.toLocaleString()} goal</span>
                    </div>
                    <Progress value={progress} className="h-3" />
                  </div>

                  <div className="flex items-center gap-6 text-sm">
                    <div>
                      <span className="font-semibold" data-testid="text-donor-count">{campaign.donorCount}</span>
                      <span className="text-muted-foreground"> donors</span>
                    </div>
                    <div>
                      <span className="font-semibold" data-testid="text-progress-percent">{Math.round(progress)}%</span>
                      <span className="text-muted-foreground"> funded</span>
                    </div>
                    <div>
                      <span className="font-semibold" data-testid="text-days-remaining">{daysLeft > 0 ? daysLeft : 0}</span>
                      <span className="text-muted-foreground"> days left</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <Button className="w-full md:w-auto" size="lg" data-testid="button-donate-main">
                    <DollarSign className="w-5 h-5 mr-2" />
                    Support This Campaign
                  </Button>
                </div>
              </div>
            </div>
          </Card>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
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
              icon={Calendar}
            />
          </div>

          {/* Recent Donors */}
          <Card className="p-6">
            <h2 className="text-xl font-semibold mb-4">Recent Donors</h2>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Donor</TableHead>
                    <TableHead className="text-right">Amount</TableHead>
                    <TableHead>Date</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {campaignDonors.slice(0, 10).map((donor) => (
                    <TableRow key={donor.id}>
                      <TableCell className="font-medium">{donor.name}</TableCell>
                      <TableCell className="text-right font-mono font-semibold">
                        ${donor.amount.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {new Date(donor.date).toLocaleDateString()}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-background border-t mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Blueroots. Empowering political campaigns through transparent fundraising.</p>
        </div>
      </footer>
    </div>
  );
}
