import { type CardHeaderProps } from "../../types/cardProps"

export const CardHeader = ({name, role }: CardHeaderProps) => {
    return (
        <header >
            <h3 className=' font-extrabold text-2xl uppercase'>{name}</h3>
            <p className=' text-sm font-extralight uppercase'>{role}</p>
        </header >
    )
}

