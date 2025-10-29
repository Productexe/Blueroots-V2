import DonorTable from '../DonorTable';
import { mockDonors } from '@/lib/mockData';

export default function DonorTableExample() {
  return (
    <div className="p-6">
      <DonorTable donors={mockDonors} />
    </div>
  );
}
