export type CardProps = {
    name: string
    role: string
    email: string
    colorClass: AllowedColors
    image?: string | null
}

export type CardHeaderProps = {
    name: string
    role: string
}

export type CardFooterProps = {
    email: string
}

export interface ColorButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    bgColor: AllowedColors
    isActive: Boolean
}

export type SavedCardData = {
    name?: string
    role?: string
    email?: string
    activeColor?: AllowedColors
    image?: string | null
}

export type AllowedColors = "bg-slate-800" | "bg-blue-700" | "bg-emerald-600" |
    "bg-rose-600" | "bg-violet-700"