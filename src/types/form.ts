export interface InputProps extends React.InputHTMLAttributes < HTMLInputElement > {
    label: string
    id: string
    error?: string
    maxLength?: number
}

export interface FormErrors {
    name: string
    role: string
    email: string
}

export interface ImageInputProps {
    label: string
    value: string | null
    onChange: (base64: string | null) => void
}