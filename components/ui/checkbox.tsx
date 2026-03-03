import * as React from "react"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

export interface CheckboxProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  ({ className, id, checked, defaultChecked, onChange, ...props }, ref) => {
    const [isChecked, setIsChecked] = React.useState(defaultChecked || false)
    const checkboxId = id || `checkbox-${Math.random().toString(36).substr(2, 9)}`
    const isControlled = checked !== undefined
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!isControlled) {
        setIsChecked(e.target.checked)
      }
      onChange?.(e)
    }
    
    const checkedState = isControlled ? checked : isChecked
    
    return (
      <div className="relative inline-flex items-center">
        <input
          type="checkbox"
          id={checkboxId}
          className="sr-only peer"
          ref={ref}
          checked={checkedState}
          onChange={handleChange}
          {...props}
        />
        <label
          htmlFor={checkboxId}
          className={cn(
            "h-5 w-5 rounded border-2 border-gray-300 bg-white transition-colors flex items-center justify-center cursor-pointer",
            checkedState && "bg-[#0ea5a4] border-[#0ea5a4]"
          )}
        >
          <Check className={cn("h-3 w-3 text-white transition-opacity", checkedState ? "opacity-100" : "opacity-0")} />
        </label>
      </div>
    )
  }
)
Checkbox.displayName = "Checkbox"

export { Checkbox }
