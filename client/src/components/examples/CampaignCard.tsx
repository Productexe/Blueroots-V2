import CampaignCard from '../CampaignCard';
import { mockCampaigns } from '@/lib/mockData';

export default function CampaignCardExample() {
  return (
    <div className="p-6 space-y-6">
      <CampaignCard
        campaign={mockCampaigns[0]}
        onEdit={(id) => console.log('Edit campaign:', id)}
        onTogglePause={(id) => console.log('Toggle pause campaign:', id)}
        onDelete={(id) => console.log('Delete campaign:', id)}
        onView={(id) => console.log('View campaign:', id)}
      />
    </div>
  );
}
