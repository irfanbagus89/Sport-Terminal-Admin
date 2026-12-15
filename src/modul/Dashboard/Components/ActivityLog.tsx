import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import type { ActivityItem } from '../data'

type Props = {
  activities: ActivityItem[]
  onViewAll?: () => void
}

const ActivityLog = ({ activities, onViewAll }: Props) => {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-sm">Activity Log</CardTitle>
        <button
          type="button"
          onClick={onViewAll}
          className="text-xs text-primary hover:underline"
        >
          See all →
        </button>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <p className="py-6 text-center text-xs text-muted-foreground">
            Belum ada aktivitas.
          </p>
        ) : (
          <ul className="space-y-4 border-l-2 border-primary/20 pl-4">
            {activities.map((a) => (
              <li key={a.text} className="relative">
                <span className="absolute -left-[22px] top-1 h-2.5 w-2.5 rounded-full bg-primary" />
                <p className="text-xs">{a.text}</p>
                <p className="text-[10px] text-muted-foreground">{a.time}</p>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  )
}

export default ActivityLog