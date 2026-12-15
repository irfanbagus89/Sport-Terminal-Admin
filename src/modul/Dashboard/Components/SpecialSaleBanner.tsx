import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

type Props = {
  kicker?: string
  title?: string
  description?: string
  buttonLabel?: string
  imageSrc?: string
  onManage?: () => void
}

const SpecialSaleBanner = ({
  kicker = 'Special Sale',
  title = 'Up to 70% OFF',
  description = 'Get your favorite sneakers with the best price!',
  buttonLabel = 'Manage Banner →',
  imageSrc = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
  onManage,
}: Props) => {
  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-500 to-purple-500 p-0 text-white">
      <div className="relative z-10 max-w-[60%] p-6">
        <p className="text-xs font-medium opacity-80">{kicker}</p>
        <h3 className="mt-1 text-2xl font-bold leading-tight">{title}</h3>
        <p className="mt-1 text-xs opacity-90">{description}</p>
        <Button
          variant="secondary"
          size="sm"
          className="mt-4 bg-white text-indigo-600 hover:bg-white/90"
          onClick={onManage}
        >
          {buttonLabel}
        </Button>
      </div>
      <img
        src={imageSrc}
        alt="Sneakers"
        className="absolute -right-4 bottom-0 h-44 w-44 rotate-[-12deg] object-contain drop-shadow-2xl"
      />
    </Card>
  )
}

export default SpecialSaleBanner