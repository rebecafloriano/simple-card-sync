import { Card } from './components/bizCard/Card'
import { InputGroup } from './components/ui/InputGroup'
import { ColorButton } from './components/ui/ColorButton'
import { useEffect, useRef, useState } from 'react'
import { type AllowedColors } from './types/cardProps'
import { type FormErrors } from './types/form'
import { ImageInput } from './components/ui/ImageInput'
import * as htmlToImage from 'html-to-image'
function App() {
  const savedData = JSON.parse(localStorage.getItem('biz-card-data') || '{}')

  const [name, setName] = useState<string>(savedData.name || "")
  const [role, setRole] = useState<string>(savedData.role || "")
  const [email, setEmail] = useState<string>(savedData.email || "")
  const [image, setImage] = useState<string | null>(savedData.image || null)

  const [errors, setErrors] = useState<FormErrors>({
    name: "",
    role: "",
    email: ""
  })

  const availableColors: AllowedColors[] = [
    "bg-slate-800",   // Grafite 
    "bg-blue-700",    // Azul Royal 
    "bg-emerald-600", // Verde Esmeralda 
    "bg-rose-600",    // Carmim 
    "bg-violet-700",  // Roxo
  ]

  const [activeColor, setActiveColor] = useState<AllowedColors>(
    savedData.activeColor || availableColors[0]
  )

  const validate = () => {
    if (name === "" && role === "" && email === "") return;
    const newErrors: FormErrors = {
      name: "",
      role: "",
      email: ""
    }

    if (name.trim() === "") {
      newErrors.name = "O nome é obrigatório"
    } else if (name.length > 15) {
      newErrors.name = "Ultrapassou 15 caracteres"
    }

    if (role.trim() === "") {
      newErrors.role = "O cargo é obrigatório"
    } else if (role.length > 24) {
      newErrors.role = "Ultrapassou 24 caracteres"
    }

    if (email.trim() === "") {
      newErrors.email = "O e-mail é obrigatório"
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Formato de e-mail inválido"
    } else if (email.length > 27) {
      newErrors.email = "Ultrapassou 27 caracteres"
    }


    setErrors(newErrors)

    return Object.values(newErrors).every(error => error === "");

  }

  useEffect(() => {
    validate()
  }, [name, role, email])

  useEffect(() => {
    const cardData = { name, role, email, activeColor, image }
    localStorage.setItem('biz-card-data', JSON.stringify(cardData))
  }, [name, role, email, activeColor, image])


  //Download card
  const cardRef = useRef<HTMLDivElement>(null)

  const downloadcard = async () => {
    if (cardRef.current === null) return

    try {
      const dataUrl = await htmlToImage.toPng(cardRef.current, {
        quality: 1,
        pixelRatio: 2,
        skipFonts: false,
      })

      const link = document.createElement('a')
      link.download = `cartao-${name || 'biz'}.png`
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error('Erro ao gerar imagem:', err)
    }
  }

  //Print card
  const handlePrint = () => {
    window.print()
  }


  return (
    <main className='bg-slate-300 min-h-screen flex flex-col md:flex-row items-center justify-center p-6 gap-10'>
      <h1 className="sr-only">Simple Card Sync - Editor de Cartões Digitais</h1>

      <section aria-labelledby="editor-title" className='bg-white p-4 pt-8 rounded-lg flex flex-col w-full max-w-[320px] md:w-80 gap-6 shadow-2xl'>
        <form className='flex flex-col gap-3'>
          <h2 className='font-extrabold text-3xl text-center text-slate-700'>Editor de Cartão</h2>
          <InputGroup
            id={"name"}
            label={"Nome"}
            value={name}
            maxLength={15}
            onChange={(e) => {
              setName(e.target.value)
              if (errors.name) setErrors({ ...errors, name: "" })

            }}
            error={errors.name}
          />


          <InputGroup
            id={"role"}
            label={"Cargo/Ocupação"}
            value={role}
            maxLength={24}
            onChange={(e) => {
              setRole(e.target.value)
              if (errors.role) setErrors({ ...errors, role: "" })
            }}
            error={errors.role}
          />

          <InputGroup
            id={"email"}
            label={"E-mail de contato"}
            type="email"
            value={email}
            maxLength={27}
            onChange={(e) => {
              setEmail(e.target.value)
              if (errors.email) setErrors({ ...errors, email: "" })
            }}
            error={errors.email}
          />

          <ImageInput
            label='Foto de Perfil'
            value={image}
            onChange={(base64) => setImage(base64)}
          />

        </form>
        <div className='flex flex-col gap-1 pb-6'>
          <h3 className="text-xl font-semibold text-slate-700">Seletor de Estilo</h3>
          <label className="text-slate-700" htmlFor="">Selecione a Cor do Cartão:</label>
          <div className="flex gap-2">
            {availableColors.map((color) => (
              <ColorButton
                key={color}
                bgColor={color}
                isActive={activeColor === color}
                onClick={() => setActiveColor(color)}
              />
            ))}

          </div>

        </div>
        <button
          onClick={downloadcard}
          className='bg-slate-700 text-white px-8 py-3 rounded-lg font-bold hover:bg-slate-800 transition-all active:scale-95 shadow-lg'
        >
          Baixar Cartão Grátis
        </button>

        <button
          type="button"
          onClick={handlePrint}
          className="w-full border-2 border-slate-800 text-slate-800 font-bold py-3 rounded-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
        >
          <span>🖨️</span> Imprimir Cartão
        </button>
      </section>

      <div ref={cardRef} id="print-area">
        <Card
          colorClass={activeColor}
          name={name}
          role={role}
          email={email}
          image={image}
        />
      </div>


    </main>
  )
}

export default App
