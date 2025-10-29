import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from '@/components/AppSidebar';
import ThemeToggle from '@/components/ThemeToggle';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { mockWithdrawals } from '@/lib/mockData';
import { useToast } from '@/hooks/use-toast';

export default function Withdrawals() {
  const { toast } = useToast();
  const style = {
    '--sidebar-width': '16rem',
    '--sidebar-width-icon': '3rem',
  };

  const [withdrawalAmount, setWithdrawalAmount] = useState('');

  // TODO: remove mock functionality
  const availableBalance = 137500;
  const pendingWithdrawals = mockWithdrawals.filter(w => w.status === 'pending');

  const handleWithdrawal = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Withdrawal requested:', withdrawalAmount);
    toast({
      title: 'Withdrawal Request Submitted',
      description: 'Your request for withdrawal is being processed.',
    });
    setWithdrawalAmount('');
  };

  const statusColors = {
    approved: 'bg-green-500/10 text-green-700 border-green-500/20',
    pending: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20',
    rejected: 'bg-red-500/10 text-red-700 border-red-500/20',
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar role="campaign_manager" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-2xl font-semibold">Withdrawals</h1>
                <p className="text-sm text-muted-foreground">Manage campaign fund withdrawals</p>
              </div>
            </div>
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6">
                  <h3 className="text-sm text-muted-foreground mb-2">Available Balance</h3>
                  <p className="text-3xl font-semibold text-green-600" data-testid="text-balance">
                    ${availableBalance.toLocaleString()}
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-sm text-muted-foreground mb-2">Pending Withdrawals</h3>
                  <p className="text-3xl font-semibold text-yellow-600">
                    {pendingWithdrawals.length}
                  </p>
                </Card>

                <Card className="p-6">
                  <h3 className="text-sm text-muted-foreground mb-2">Total Withdrawn</h3>
                  <p className="text-3xl font-semibold">
                    $50,000
                  </p>
                </Card>
              </div>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Request Withdrawal</h3>
                <form onSubmit={handleWithdrawal} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="amount">Withdrawal Amount ($)</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="Enter amount"
                      value={withdrawalAmount}
                      onChange={(e) => setWithdrawalAmount(e.target.value)}
                      data-testid="input-withdrawal"
                      min="100"
                      max={availableBalance}
                      required
                    />
                    <p className="text-xs text-muted-foreground">
                      Minimum withdrawal: $100. Funds will be transferred to your verified bank account.
                    </p>
                  </div>
                  <Button type="submit" data-testid="button-request">
                    Request Withdrawal
                  </Button>
                </form>
              </Card>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Withdrawal History</h3>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Campaign</TableHead>
                        <TableHead className="text-right">Amount</TableHead>
                        <TableHead>Requested</TableHead>
                        <TableHead>Processed</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {mockWithdrawals.map((withdrawal) => (
                        <TableRow key={withdrawal.id} data-testid={`row-withdrawal-${withdrawal.id}`}>
                          <TableCell className="font-medium">{withdrawal.campaignTitle}</TableCell>
                          <TableCell className="text-right font-mono">
                            ${withdrawal.amount.toLocaleString()}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {new Date(withdrawal.requestedAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {withdrawal.processedAt ? new Date(withdrawal.processedAt).toLocaleDateString() : '-'}
                          </TableCell>
                          <TableCell>
                            <Badge className={statusColors[withdrawal.status]}>
                              {withdrawal.status.charAt(0).toUpperCase() + withdrawal.status.slice(1)}
                            </Badge>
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
