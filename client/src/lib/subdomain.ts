// Utility to detect if we're on the admin subdomain
export function isAdminSubdomain(): boolean {
  // In development, check for localhost:5000/admin/* routes
  if (import.meta.env.DEV) {
    return window.location.pathname.startsWith('/admin');
  }
  
  // In production, check for admin.bluerrot subdomain
  const hostname = window.location.hostname;
  return hostname.startsWith('admin.');
}

// Get the appropriate role based on subdomain
export function getUserRole(): 'campaign_manager' | 'admin' {
  return isAdminSubdomain() ? 'admin' : 'campaign_manager';
}
