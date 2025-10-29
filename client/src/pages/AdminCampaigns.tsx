import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from '@/components/AppSidebar';
import ThemeToggle from '@/components/ThemeToggle';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Download, CheckCircle, XCircle, Eye } from 'lucide-react';
import { mockCampaigns } from '@/lib/mockData';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useState } from 'react';

export default function AdminCampaigns() {
  const [selectedCampaign, setSelectedCampaign] = useState<string | null>(null);
  const [adminNotes, setAdminNotes] = useState('');

  const style = {
    '--sidebar-width': '16rem',
    '--sidebar-width-icon': '3rem',
  };

  const statusColors = {
    approved: 'bg-green-500/10 text-green-700 border-green-500/20',
    pending: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20',
    paused: 'bg-gray-500/10 text-gray-700 border-gray-500/20',
    rejected: 'bg-red-500/10 text-red-700 border-red-500/20',
    deleted: 'bg-red-500/10 text-red-700 border-red-500/20',
  };

  const handleApprove = (id: string) => {
    console.log('Approve campaign:', id, 'Notes:', adminNotes);
    setSelectedCampaign(null);
    setAdminNotes('');
  };

  const handleReject = (id: string) => {
    console.log('Reject campaign:', id, 'Notes:', adminNotes);
    setSelectedCampaign(null);
    setAdminNotes('');
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar role="admin" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 p-4 border-b">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-2xl font-semibold">Campaign Oversight</h1>
                <p className="text-sm text-muted-foreground">Review and approve campaigns</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="outline" data-testid="button-export">
                <Download className="w-4 h-4 mr-2" />
                Export Campaigns
              </Button>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto space-y-6">
              <Card className="p-6">
                <div className="flex gap-4 mb-6">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      placeholder="Search campaigns..."
                      className="pl-10"
                      data-testid="input-search"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {mockCampaigns.map((campaign) => (
                    <Card key={campaign.id} className="p-6" data-testid={`card-campaign-${campaign.id}`}>
                      <div className="flex flex-col md:flex-row gap-6">
                        {campaign.imageUrl && (
                          <img
                            src={campaign.imageUrl}
                            alt={campaign.title}
                            className="w-full md:w-32 h-32 object-cover rounded-lg"
                          />
                        )}
                        <div className="flex-1 space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            <div>
                              <h3 className="text-lg font-semibold">{campaign.title}</h3>
                              <p className="text-sm text-muted-foreground">
                                Created by {campaign.managerName}
                              </p>
                            </div>
                            <Badge className={statusColors[campaign.status]}>
                              {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
                            </Badge>
                          </div>

                          <p className="text-sm text-muted-foreground line-clamp-2">
                            {campaign.description}
                          </p>

                          <div className="flex flex-wrap items-center gap-4 text-sm">
                            <span>
                              <span className="font-medium">Goal:</span> ${campaign.goalAmount.toLocaleString()}
                            </span>
                            <span>
                              <span className="font-medium">Raised:</span> ${campaign.raisedAmount.toLocaleString()}
                            </span>
                            <span>
                              <span className="font-medium">Donors:</span> {campaign.donorCount}
                            </span>
                            <Badge variant="outline">{campaign.category}</Badge>
                          </div>

                          <div className="flex gap-2 pt-2">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => setSelectedCampaign(campaign.id)}
                                  data-testid={`button-review-${campaign.id}`}
                                >
                                  <Eye className="w-4 h-4 mr-1" />
                                  Review
                                </Button>
                              </DialogTrigger>
                              <DialogContent className="max-w-2xl">
                                <DialogHeader>
                                  <DialogTitle>Review Campaign</DialogTitle>
                                  <DialogDescription>
                                    Review campaign details and KYC information before approval
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div>
                                    <h4 className="font-semibold mb-2">Campaign Details</h4>
                                    <div className="space-y-2 text-sm">
                                      <p><span className="font-medium">Title:</span> {campaign.title}</p>
                                      <p><span className="font-medium">Manager:</span> {campaign.managerName}</p>
                                      <p><span className="font-medium">Category:</span> {campaign.category}</p>
                                      <p><span className="font-medium">Goal:</span> ${campaign.goalAmount.toLocaleString()}</p>
                                    </div>
                                  </div>

                                  <div>
                                    <Label htmlFor="notes">Admin Notes (Internal)</Label>
                                    <Textarea
                                      id="notes"
                                      placeholder="Add notes about this review..."
                                      value={adminNotes}
                                      onChange={(e) => setAdminNotes(e.target.value)}
                                      rows={3}
                                      data-testid="input-notes"
                                    />
                                  </div>
                                </div>
                                <DialogFooter>
                                  <Button
                                    variant="outline"
                                    onClick={() => handleReject(campaign.id)}
                                    data-testid="button-reject"
                                  >
                                    <XCircle className="w-4 h-4 mr-2" />
                                    Reject
                                  </Button>
                                  <Button
                                    onClick={() => handleApprove(campaign.id)}
                                    data-testid="button-approve"
                                  >
                                    <CheckCircle className="w-4 h-4 mr-2" />
                                    Approve
                                  </Button>
                                </DialogFooter>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
