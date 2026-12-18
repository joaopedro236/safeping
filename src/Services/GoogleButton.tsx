
import { useEffect, useRef } from 'react'

interface GoogleResponse {
    credential: string
}

interface GoogleButtonOptions {
    type?: 'standard' | 'icon'
    theme?: 'outline' | 'filled_blue' | 'filled_black'
    size?: 'large' | 'medium' | 'small'
    shape?: 'rectangular' | 'pill' | 'circle' | 'square'
    text?: 'signin_with' | 'signup_with' | 'continue_with' | 'signin'
    width?: number
    logo_alignment?: 'left' | 'center'
}

declare global {
    interface Window {
        google?: {
            accounts: {
                id: {
                    initialize: (config: {
                        client_id: string
                        callback: (response: GoogleResponse) => void
                    }) => void
                    renderButton: (
                        element: HTMLElement,
                        options: GoogleButtonOptions
                    ) => void
                }
            }
        }
    }
}

interface GoogleButtonProps {
    onSuccess: (credential: string) => void
}

export default function GoogleButton({ onSuccess }: GoogleButtonProps) {
    const buttonRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const renderGoogleButton = () => {
            if (!window.google || !buttonRef.current) return

            window.google.accounts.id.initialize({
                client_id:`${import.meta.env.VITE_ID_GOOGLE}`,
                callback: (response) => {
                    onSuccess(response.credential)
                }
            })

            window.google.accounts.id.renderButton(buttonRef.current, {
                type: 'standard',
                theme: 'outline',
                size: 'large',
                shape: 'rectangular',
                text: 'continue_with',
                width: 328,
                logo_alignment: 'center',
            })
        }

        if (window.google) {
            renderGoogleButton()
            return
        }

        const interval = setInterval(() => {
            if (window.google) {
                clearInterval(interval)
                renderGoogleButton()
            }
        }, 100)

        return () => clearInterval(interval)
    }, [onSuccess])

    return <div className="google-button" ref={buttonRef} />
}
