import type { ColorButtonProps } from "../../types/cardProps"
export const ColorButton = ({ bgColor, isActive, ...props }: ColorButtonProps) => {
  return (
    <button
      className={`w-6 h-6 rounded-full ${bgColor} ${isActive ? 'ring-2 ring-offset-2 ring-slate-400 scale-110' : 'hover:scale-110 opacity-80'}`}
      {...props}
    />

      
  )
}
