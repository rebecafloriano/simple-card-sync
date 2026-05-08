import { Dot } from "lucide-react"
import { type CardFooterProps } from "../../types/cardProps"

export const CardFooter = ({email }: CardFooterProps) => {
  return (
      <footer className="flex flex-wrap items-center text-[11px] opacity-80 gap-y-1">
          <address className="not-italic flex items-center">
              <span>simplecardsync.com</span>
              <Dot
                  size={16}
                  color="white"
              />
              <span>{ email}</span>
          </address>

      </footer>
  )
}

