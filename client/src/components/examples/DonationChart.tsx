import DonationChart from '../DonationChart';
import { mockDonationTrends } from '@/lib/mockData';

export default function DonationChartExample() {
  return (
    <div className="p-6">
      <DonationChart data={mockDonationTrends} />
    </div>
  );
}
