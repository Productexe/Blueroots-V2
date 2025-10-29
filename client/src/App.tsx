import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Auth pages
import Signup from "@/pages/Signup";
import Login from "@/pages/Login";

// Campaign Manager pages
import Dashboard from "@/pages/Dashboard";
import Campaigns from "@/pages/Campaigns";
import CampaignDetail from "@/pages/CampaignDetail";
import CreateCampaign from "@/pages/CreateCampaign";
import KYCVerification from "@/pages/KYCVerification";
import Withdrawals from "@/pages/Withdrawals";
import Settings from "@/pages/Settings";

// Admin pages
import AdminDashboard from "@/pages/AdminDashboard";
import AdminUsers from "@/pages/AdminUsers";
import AdminCampaigns from "@/pages/AdminCampaigns";
import AdminWithdrawals from "@/pages/AdminWithdrawals";

function Router() {
  return (
    <Switch>
      {/* Auth Routes */}
      <Route path="/" component={Login} />
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />

      {/* Campaign Manager Routes */}
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/campaigns" component={Campaigns} />
      <Route path="/campaigns/new" component={CreateCampaign} />
      <Route path="/campaigns/:id" component={CampaignDetail} />
      <Route path="/campaigns/edit/:id" component={CreateCampaign} />
      <Route path="/kyc" component={KYCVerification} />
      <Route path="/withdrawals" component={Withdrawals} />
      <Route path="/settings" component={Settings} />

      {/* Admin Routes */}
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/users" component={AdminUsers} />
      <Route path="/admin/campaigns" component={AdminCampaigns} />
      <Route path="/admin/withdrawals" component={AdminWithdrawals} />

      {/* Fallback to 404 */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
