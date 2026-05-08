import type { ImageInputProps } from "../../types/form"

export const ImageInput = ({ label, value, onChange }: ImageInputProps) => {

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]

        if (file) {
            if (file.size > 1024 * 1024) {
                alert("A imagem é muito grande! Escolha uma de até 1MB.")
                return
            }

            const reader = new FileReader()
            reader.onloadend = () => {
                onChange(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    return (
        <div className="flex flex-col gap-1">
            <label className="text-xs tracking-wider text-slate-600 font-semibold uppercase">
                {label}
            </label>

            <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-md border border-slate-200">
                {/* Preview da Imagem com Botão de Remover Embutido */}
                <div className="relative w-12 h-12 bg-slate-200 rounded-sm overflow-hidden shrink-0 border border-slate-300">
                    {value ? (
                        <>
                            <img
                                src={value}
                                alt="Preview"
                                className="w-full h-full object-cover"
                            />
                            <button
                                type="button"
                                onClick={() => onChange(null)}
                                className="absolute top-0 right-0 bg-red-500 text-white w-5 h-5 flex items-center justify-center text-[10px] font-bold shadow-sm"
                                style={{ lineHeight: 0 }}
                                title="Remover"
                            >
                                ✕
                            </button>
                        </>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-slate-400 text-xl">
                            👤
                        </div>
                    )}
                </div>

                {/* Input de Arquivo */}
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="text-[10px] text-slate-500
                        file:mr-2 file:py-1 file:px-2
                        file:rounded-sm file:border-0
                        file:text-[10px] file:font-semibold
                        file:bg-slate-800 file:text-white
                        hover:file:bg-slate-700 file:cursor-pointer
                        cursor-pointer flex-1 min-w-0"
                />
            </div>
        </div>
    )
}
