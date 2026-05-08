import { IdCard } from "lucide-react"
export const CardBrand = () => {
  return (
      <div className="flex gap-1 items-center " aria-hidden="true">
          <IdCard
              color="white"
              size={28}
              aria-hidden="true"
              strokeWidth={1}
          />
          <span className="text-[10px] font-bold tracking-widest uppercase"> Digital BizCard</span>
      </div>
  )
}

