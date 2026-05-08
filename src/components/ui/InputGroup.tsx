import type { InputProps } from "../../types/form"

export const InputGroup = ({ id, label, error, maxLength, ...props }: InputProps) => {
    const currentLength = String(props.value || "").length
    return (
        <div className='flex flex-col'>
            <div className="flex justify-between items-end">
                <label className="text-xs tracking-wider text-slate-600" htmlFor={id}>
                    {label}
                </label>


                {maxLength && (
                    <span className={`text-[10px] tabular-nums ${currentLength >= maxLength ? 'text-red-500 font-bold' : 'text-slate-400'
                        }`}>
                        {currentLength}/{maxLength}
                    </span>
                )}
            </div>

            <input
                id={id}
                maxLength={maxLength}
                className={`border rounded-sm p-1 outline-none transition-all ${error ? 'border-red-500 focus:ring-red-100' : 'border-slate-400 focus:ring-blue-100'
                    }`}
                {...props}
            />

            <div className="min-h-4">
                {error && <span className="text-red-500 text-[10px] font-medium leading-none">{error}</span>}
            </div>
        </div>
    )
}

