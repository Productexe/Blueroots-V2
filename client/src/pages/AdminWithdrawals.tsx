import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from '@/components/AppSidebar';
import ThemeToggle from '@/components/ThemeToggle';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { CheckCircle, XCircle, Eye, Download } from 'lucide-react';
import { mockWithdrawals } from '@/lib/mockData';

export default function AdminWithdrawals() {
  const style = {
    '--sidebar-width': '16rem',
    '--sidebar-width-icon': '3rem',
  };

  const statusColors = {
    approved: 'bg-green-500/10 text-green-700 border-green-500/20',
    pending: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20',
    rejected: 'bg-red-500/10 text-red-700 border-red-500/20',
  };

  const handleApprove = (id: string) => {
    console.log('Approve withdrawal:', id);
  };

  const handleReject = (id: string) => {
    console.log('Reject withdrawal:', id);
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar role="admin" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-2xl font-semibold">Withdrawal Management</h1>
                <p className="text-sm text-muted-foreground">Review and approve withdrawal requests</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button variant="outline" data-testid="button-export">
                <Download className="w-4 h-4 mr-2" />
                Export Withdrawals
              </Button>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                  <h3 className="text-sm text-muted-foreground mb-2">Pending Requests</h3>
                  <p className="text-3xl font-semibold text-yellow-600">
                    {mockWithdrawals.filter(w => w.status === 'pending').length}
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-sm text-muted-foreground mb-2">Approved This Month</h3>
                  <p className="text-3xl font-semibold text-green-600">
                    {mockWithdrawals.filter(w => w.status === 'approved').length}
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-sm text-muted-foreground mb-2">Total Processed</h3>
                  <p className="text-3xl font-semibold">
                    ${mockWithdrawals
                      .filter(w => w.status === 'approved')
                      .reduce((sum, w) => sum + w.amount, 0)
                      .toLocaleString()}
                  </p>
                </Card>
              </div>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Withdrawal Requests</h3>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Campaign</TableHead>
                        <TableHead>Manager</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                        <TableHead>Requested</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="w-[150px]">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockWithdrawals.map((withdrawal) => (
                        <TableRow key={withdrawal.id} data-testid={`row-withdrawal-${withdrawal.id}`}>
                          <TableCell className="font-medium">{withdrawal.campaignTitle}</TableCell>
                          <TableCell className="text-muted-foreground">{withdrawal.managerName}</TableCell>
                          <TableCell className="text-right font-mono font-semibold">
                            ${withdrawal.amount.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {new Date(withdrawal.requestedAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <Badge className={statusColors[withdrawal.status]}>
                              {withdrawal.status.charAt(0).toUpperCase() + withdrawal.status.slice(1)}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <div className="flex gap-2">
                              <Dialog>
                                <DialogTrigger asChild>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    data-testid={`button-review-${withdrawal.id}`}
                                  >
                                    <Eye className="w-4 h-4" />
                                  </Button>
                                </DialogTrigger>
                                <DialogContent>
                                  <DialogHeader>
                                    <DialogTitle>Review Withdrawal Request</DialogTitle>
                                    <DialogDescription>
                                      Verify withdrawal details before approval
                                    </DialogDescription>
                                  </DialogHeader>
                                  <div className="space-y-4">
                                    <div>
                                      <p className="text-sm font-medium">Campaign</p>
                                      <p className="text-sm text-muted-foreground">{withdrawal.campaignTitle}</p>
                                    </div>
                                    <div>
                                      <p className="text-sm font-medium">Campaign Manager</p>
                                      <p className="text-sm text-muted-foreground">{withdrawal.managerName}</p>
                                    </div>
                                    <div>
                                      <p className="text-sm font-medium">Amount</p>
                                      <p className="text-2xl font-semibold">${withdrawal.amount.toLocaleString()}</p>
                                    </div>
                                    <div>
                                      <p className="text-sm font-medium">Requested Date</p>
                                      <p className="text-sm text-muted-foreground">
                                        {new Date(withdrawal.requestedAt).toLocaleString()}
                                      </p>
                                    </div>
                                  </div>
                                  <DialogFooter>
                                    <Button
                                      variant="outline"
                                      onClick={() => handleReject(withdrawal.id)}
                                      data-testid="button-reject-withdrawal"
                                    >
                                      <XCircle className="w-4 h-4 mr-2" />
                                      Reject
                                    </Button>
                                    <Button
                                      onClick={() => handleApprove(withdrawal.id)}
                                      data-testid="button-approve-withdrawal"
                                    >
                                      <CheckCircle className="w-4 h-4 mr-2" />
                                      Approve
                                    </Button>
                                  </DialogFooter>
                                </DialogContent>
                              </Dialog>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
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
