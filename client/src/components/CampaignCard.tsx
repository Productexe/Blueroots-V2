import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Edit, Pause, Play, Trash2, Eye } from 'lucide-react';
import type { Campaign } from '@shared/types';

interface CampaignCardProps {
  campaign: Campaign;
  onEdit?: (id: string) => void;
  onTogglePause?: (id: string) => void;
  onDelete?: (id: string) => void;
  onView?: (id: string) => void;
}

export default function CampaignCard({ campaign, onEdit, onTogglePause, onDelete, onView }: CampaignCardProps) {
  const progress = (campaign.raisedAmount / campaign.goalAmount) * 100;
  const daysLeft = Math.ceil((new Date(campaign.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24));

  const statusColors = {
    approved: 'bg-green-500/10 text-green-700 border-green-500/20',
    pending: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20',
    paused: 'bg-gray-500/10 text-gray-700 border-gray-500/20',
    rejected: 'bg-red-500/10 text-red-700 border-red-500/20',
    deleted: 'bg-red-500/10 text-red-700 border-red-500/20',
  };

  return (
    <Card className="overflow-hidden">
      <div className="flex flex-col md:flex-row">
        {campaign.imageUrl && (
          <div className="w-full md:w-48 h-48 md:h-auto">
            <img
              src={campaign.imageUrl}
              alt={campaign.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}
        <div className="flex-1 p-6">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <h3 className="text-lg font-semibold">{campaign.title}</h3>
              <Badge variant="outline" className="mt-2">{campaign.category}</Badge>
            </div>
            <Badge className={statusColors[campaign.status]}>
              {campaign.status.charAt(0).toUpperCase() + campaign.status.slice(1)}
            </Badge>
          </div>

          <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
            {campaign.description}
          </p>

          <div className="space-y-3 mb-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="font-medium">${campaign.raisedAmount.toLocaleString()}</span>
                <span className="text-muted-foreground">of ${campaign.goalAmount.toLocaleString()}</span>
              </div>
              <Progress value={progress} className="h-2" />
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{campaign.donorCount} donors</span>
              <span className="text-muted-foreground">{daysLeft > 0 ? `${daysLeft} days left` : 'Ended'}</span>
            </div>
          </div>

          <div className="flex gap-2 flex-wrap">
            {onView && (
              <Button size="sm" variant="outline" onClick={() => onView(campaign.id)} data-testid={`button-view-${campaign.id}`}>
                <Eye className="w-4 h-4 mr-1" />
                View
              </Button>
            )}
            {onEdit && campaign.status !== 'deleted' && (
              <Button size="sm" variant="outline" onClick={() => onEdit(campaign.id)} data-testid={`button-edit-${campaign.id}`}>
                <Edit className="w-4 h-4 mr-1" />
                Edit
              </Button>
            )}
            {onTogglePause && campaign.status !== 'deleted' && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => onTogglePause(campaign.id)}
                data-testid={`button-pause-${campaign.id}`}
              >
                {campaign.status === 'paused' ? (
                  <>
                    <Play className="w-4 h-4 mr-1" />
                    Resume
                  </>
                ) : (
                  <>
                    <Pause className="w-4 h-4 mr-1" />
                    Pause
                  </>
                )}
              </Button>
            )}
            {onDelete && campaign.status !== 'deleted' && (
              <Button size="sm" variant="outline" onClick={() => onDelete(campaign.id)} data-testid={`button-delete-${campaign.id}`}>
                <Trash2 className="w-4 h-4 mr-1" />
                Delete
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
