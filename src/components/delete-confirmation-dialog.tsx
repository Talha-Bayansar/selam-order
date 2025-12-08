import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card'
import { Spinner } from '@/components/ui/spinner'

interface DeleteConfirmationDialogProps {
  isOpen: boolean
  title: string
  description: string
  onConfirm: () => void | Promise<void>
  onCancel: () => void
  isPending?: boolean
  confirmLabel?: string
  cancelLabel?: string
}

export function DeleteConfirmationDialog({
  isOpen,
  title,
  description,
  onConfirm,
  onCancel,
  isPending = false,
  confirmLabel = 'Delete',
  cancelLabel = 'Cancel',
}: DeleteConfirmationDialogProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-in fade-in duration-200">
      <Card className="w-full max-w-sm shadow-lg">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-end gap-2">
          <Button variant="outline" onClick={onCancel} disabled={isPending}>
            {cancelLabel}
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            disabled={isPending}
          >
            {isPending && <Spinner className="mr-2" />}
            {isPending ? 'Deleting...' : confirmLabel}
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}
