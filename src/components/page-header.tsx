import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'

interface PageHeaderProps {
  title: string
  description?: string
  backTo?: string
  backLabel?: string
  className?: string
  children?: React.ReactNode
}

export function PageHeader({
  title,
  description,
  backTo,
  backLabel = 'Back',
  className,
  children,
}: PageHeaderProps) {
  return (
    <div className={cn('flex items-center gap-4 mb-6', className)}>
      {backTo && (
        <Link to={backTo}>
          <Button variant="ghost" size="icon" aria-label={backLabel}>
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
      )}
      <div className="flex-1">
        <h1 className="text-2xl font-bold">{title}</h1>
        {description && (
          <p className="text-muted-foreground text-sm">{description}</p>
        )}
      </div>
      {children}
    </div>
  )
}
