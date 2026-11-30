import { Dialog, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { BRAND } from '@/data/adviserData'
import { Badge } from '@/components/ui/badge'

interface VideoModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function VideoModal({ open, onOpenChange }: VideoModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogHeader>
        <Badge variant="accent" className="w-fit mb-1">
          Free Test Secrets Course
        </Badge>
        <DialogTitle>Watch Before You Study</DialogTitle>
        <p className="text-sm text-muted-foreground">
          Our instructors wrote national certification exams. This video reveals how
          questions are built — so you can take them apart on exam day.
        </p>
      </DialogHeader>

      <div className="overflow-hidden rounded-xl border border-border bg-inverted">
        <video
          src={BRAND.freeTestSecretsVideoUrl}
          controls
          playsInline
          className="w-full aspect-video"
        >
          Your browser does not support HTML5 video.
        </video>
      </div>
    </Dialog>
  )
}
