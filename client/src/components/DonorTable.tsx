import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Card } from '@/components/ui/card';
import type { Donor } from '@shared/types';

interface DonorTableProps {
  donors: Donor[];
  title?: string;
}

export default function DonorTable({ donors, title = 'Recent Donors' }: DonorTableProps) {
  return (
    <Card className="p-6">
      <h3 className="text-lg font-semibold mb-4">{title}</h3>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Donor Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {donors.map((donor) => (
              <TableRow key={donor.id} data-testid={`row-donor-${donor.id}`}>
                <TableCell className="font-medium">{donor.name}</TableCell>
                <TableCell className="text-muted-foreground">{donor.email}</TableCell>
                <TableCell className="text-right font-mono">${donor.amount.toLocaleString()}</TableCell>
                <TableCell className="text-muted-foreground">
                  {new Date(donor.date).toLocaleDateString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
