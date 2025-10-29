import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from '@/components/AppSidebar';
import ThemeToggle from '@/components/ThemeToggle';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { Upload, CheckCircle, Clock, XCircle } from 'lucide-react';
import { mockKYCData } from '@/lib/mockData';

export default function KYCVerification() {
  const style = {
    '--sidebar-width': '16rem',
    '--sidebar-width-icon': '3rem',
  };

  // TODO: remove mock functionality
  const kycStatus = mockKYCData.status;

  const [formData, setFormData] = useState({
    fullName: mockKYCData.fullName,
    address: mockKYCData.address,
    city: mockKYCData.city,
    state: mockKYCData.state,
    zipCode: mockKYCData.zipCode,
    ssnOrEin: '',
    bankName: mockKYCData.bankName,
    accountNumber: '',
    routingNumber: mockKYCData.routingNumber,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('KYC submitted:', formData);
  };

  const statusConfig = {
    approved: { icon: CheckCircle, color: 'text-green-600', bg: 'bg-green-500/10 text-green-700 border-green-500/20', label: 'Approved' },
    pending: { icon: Clock, color: 'text-yellow-600', bg: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20', label: 'Pending Review' },
    rejected: { icon: XCircle, color: 'text-red-600', bg: 'bg-red-500/10 text-red-700 border-red-500/20', label: 'Rejected' },
  };

  const StatusIcon = statusConfig[kycStatus].icon;

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar role="campaign_manager" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-2xl font-semibold">KYC Verification</h1>
                <p className="text-sm text-muted-foreground">Complete your identity verification</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Badge className={statusConfig[kycStatus].bg}>
                <StatusIcon className="w-4 h-4 mr-1" />
                {statusConfig[kycStatus].label}
              </Badge>
            </div>
          </header>
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-3xl mx-auto">
              <Card className="p-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="fullName">Full Legal Name *</Label>
                        <Input
                          id="fullName"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          data-testid="input-fullname"
                          disabled={kycStatus === 'approved'}
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="ssnOrEin">SSN or EIN *</Label>
                        <Input
                          id="ssnOrEin"
                          type="password"
                          placeholder="XXX-XX-XXXX"
                          value={formData.ssnOrEin}
                          onChange={(e) => setFormData({ ...formData, ssnOrEin: e.target.value })}
                          data-testid="input-ssn"
                          disabled={kycStatus === 'approved'}
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Address</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="address">Street Address *</Label>
                        <Input
                          id="address"
                          value={formData.address}
                          onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                          data-testid="input-address"
                          disabled={kycStatus === 'approved'}
                          required
                        />
                      </div>

                      <div className="grid grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="city">City *</Label>
                          <Input
                            id="city"
                            value={formData.city}
                            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                            data-testid="input-city"
                            disabled={kycStatus === 'approved'}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="state">State *</Label>
                          <Input
                            id="state"
                            value={formData.state}
                            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                            data-testid="input-state"
                            disabled={kycStatus === 'approved'}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="zipCode">ZIP Code *</Label>
                          <Input
                            id="zipCode"
                            value={formData.zipCode}
                            onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                            data-testid="input-zip"
                            disabled={kycStatus === 'approved'}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Government ID</h3>
                    <div className="border-2 border-dashed rounded-lg p-8 text-center hover-elevate active-elevate-2 cursor-pointer">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground">
                        Upload driver's license or passport
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        PDF, PNG, JPG up to 10MB
                      </p>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-4">Banking Information</h3>
                    <div className="grid grid-cols-1 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="bankName">Bank Name *</Label>
                        <Input
                          id="bankName"
                          value={formData.bankName}
                          onChange={(e) => setFormData({ ...formData, bankName: e.target.value })}
                          data-testid="input-bank"
                          disabled={kycStatus === 'approved'}
                          required
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="accountNumber">Account Number *</Label>
                          <Input
                            id="accountNumber"
                            type="password"
                            value={formData.accountNumber}
                            onChange={(e) => setFormData({ ...formData, accountNumber: e.target.value })}
                            data-testid="input-account"
                            disabled={kycStatus === 'approved'}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="routingNumber">Routing Number *</Label>
                          <Input
                            id="routingNumber"
                            value={formData.routingNumber}
                            onChange={(e) => setFormData({ ...formData, routingNumber: e.target.value })}
                            data-testid="input-routing"
                            disabled={kycStatus === 'approved'}
                            required
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {kycStatus !== 'approved' && (
                    <div className="flex gap-4 justify-end pt-4">
                      <Button type="button" variant="outline" data-testid="button-save-draft">
                        Save as Draft
                      </Button>
                      <Button type="submit" data-testid="button-submit">
                        Submit for Review
                      </Button>
                    </div>
                  )}
                </form>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
