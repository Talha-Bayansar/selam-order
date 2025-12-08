import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { FieldLabel } from '@/components/ui/field'
import { Plus, Trash2 } from 'lucide-react'

interface QuantityOptionsInputProps {
  quantityOptions: string[]
  onChange: (options: string[]) => void
}

export function QuantityOptionsInput({
  quantityOptions,
  onChange,
}: QuantityOptionsInputProps) {
  const addQuantityOption = () => {
    onChange([...quantityOptions, ''])
  }

  const removeQuantityOption = (index: number) => {
    onChange(quantityOptions.filter((_, i) => i !== index))
  }

  const updateQuantityOption = (index: number, value: string) => {
    const updated = [...quantityOptions]
    updated[index] = value
    onChange(updated)
  }

  return (
    <div className="space-y-2">
      <FieldLabel>Quantity Options</FieldLabel>
      <div className="space-y-2">
        {quantityOptions.map((option, index) => (
          <div key={index} className="flex gap-2">
            <Input
              type="text"
              value={option}
              onChange={(e) => updateQuantityOption(index, e.target.value)}
              placeholder="E.g., 1, 2, 5, 10"
              className="flex-1"
            />
            {quantityOptions.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removeQuantityOption(index)}
                aria-label={`Remove option ${index + 1}`}
              >
                <Trash2 className="h-4 w-4 text-muted-foreground" />
              </Button>
            )}
          </div>
        ))}
        <Button
          type="button"
          variant="outline"
          onClick={addQuantityOption}
          className="w-full"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Option
        </Button>
      </div>
    </div>
  )
}
