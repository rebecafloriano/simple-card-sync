import { CardBrand } from './CardBrand'
import { CardFooter } from './CardFooter'
import { CardHeader } from "./CardHeader"
import { type CardProps } from "../../types/cardProps"

export const Card = ({ name, role, email, colorClass, image }: CardProps) => {
    return (
        <article className={`flex flex-col text-white ${colorClass} h-52 w-80 rounded-lg p-5 justify-between shadow-2xl`}>

            <div className="flex justify-between items-start gap-4">
               
                <div className="flex-1 border-b border-white/30 pb-2">
                    <CardHeader
                        name={name}
                        role={role}
                    />
                </div>

                <div className="w-16 h-16 rounded-sm border border-white/30 bg-white/10 overflow-hidden shrink-0 flex items-center justify-center">
                    {image ? (
                        <img src={image} alt="Profile" className="w-full h-full object-cover" />
                    ) : (
                        <span className="text-xl opacity-20">👤</span>
                    )}
                </div>
            </div>

            <CardBrand />
            <CardFooter email={email} />
        </article>
    )
}