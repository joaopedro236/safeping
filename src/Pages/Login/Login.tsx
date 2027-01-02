import DotGrid from '../../components/DotGrid.jsx'
import './login.css'
import type { Dispatch, SetStateAction } from 'react'
import { useState, useEffect, useRef } from 'react'
import GoogleButton from '../../Services/GoogleButton'
import login from '@/Requisitions/login.js'
import Terms from '../Terms/Terms.js';
import loginGoogle from '@/Requisitions/loginGoogle.js'
declare global {
    interface Window {
        onRecaptchaScriptLoad?: () => void;
        grecaptcha?: {
            ready: (callback: () => void) => void;
            render: (
                container: HTMLElement,
                parameters: {
                    sitekey: string;
                    size: "invisible" | "normal";
                    theme?: "light" | "dark";
                    callback: (token: string) => void;
                    "expired-callback"?: () => void;
                    "error-callback"?: () => void;
                }
            ) => number;
            execute: (widgetId: number) => void;
            reset: (widgetId?: number) => void;
        };
    }
}


interface loginInterface {
    setLogin: Dispatch<SetStateAction<boolean>>
    setCheckUser: Dispatch<SetStateAction<boolean>>
    setErrorMessage: Dispatch<SetStateAction<string>>
}
export default function Login({ setLogin,setCheckUser, setErrorMessage }: loginInterface) {
    const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
    const [recaptchaReady, setRecaptchaReady] = useState(false);
    const [terms, setTerms] = useState(false)

    const [recaptchaLoading, setRecaptchaLoading] = useState(false);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const recaptchaWidget = useRef<number | null>(null);
    useEffect(() => {
        let active = true;

        const initializeRecaptcha = () => {
            window.grecaptcha?.ready(() => {
                if (!active || !window.grecaptcha || recaptchaWidget.current !== null) {
                    return;
                }

                const container = document.getElementById("recaptcha-invisible");

                if (!container) return;

                recaptchaWidget.current = window.grecaptcha.render(container, {
                    sitekey: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
                    size: "invisible",

                    callback: (token: string) => {
                        if (!active) return;

                        setRecaptchaToken(token);
                        setRecaptchaLoading(false);
                    },

                    "expired-callback": () => {
                        if (!active) return;

                        setRecaptchaToken(null);
                        setRecaptchaLoading(false);
                    },

                    "error-callback": () => {
                        if (!active) return;

                        setRecaptchaToken(null);
                        setRecaptchaLoading(false);
                    },
                });

                setRecaptchaReady(true);
            });
        };

        if (window.grecaptcha) {
            initializeRecaptcha();
        } else {
            let script = document.getElementById(
                "google-recaptcha-script"
            ) as HTMLScriptElement | null;

            if (!script) {
                script = document.createElement("script");
                script.id = "google-recaptcha-script";
                script.src = "https://www.google.com/recaptcha/api.js?render=explicit";
                script.async = true;
                script.defer = true;
                document.head.appendChild(script);
            }

            script.addEventListener("load", initializeRecaptcha);
        }

        return () => {
            active = false;
        };
    }, []);
    const handleRecaptcha = () => {
        if (
            !window.grecaptcha ||
            recaptchaWidget.current === null ||
            !recaptchaReady ||
            recaptchaLoading ||
            recaptchaToken
        ) {
            return;
        }

        setRecaptchaLoading(true);

        try {
            window.grecaptcha.execute(recaptchaWidget.current);
        } catch {
            setRecaptchaLoading(false);
            setRecaptchaToken(null);
        }
    };



    useEffect(() => {
        const renderCaptcha = () => {
            const el = document.getElementById("recaptcha-container");

            if (!el || el.hasChildNodes() || !window.grecaptcha?.render) return;

            window.grecaptcha.render(el, {
                sitekey: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
                theme: "dark",
                size: "normal",
                callback: (token: string) => {
                    setRecaptchaToken(token);
                    setErrorMessage("");
                },
                "expired-callback": () => {
                    setRecaptchaToken(null);
                },
            });
        };

        if (window.grecaptcha?.render) {
            window.grecaptcha.ready?.(renderCaptcha);
            return;
        }

        window.onRecaptchaScriptLoad = () => {
            window.grecaptcha?.ready?.(renderCaptcha);
        };

        if (!document.getElementById("google-recaptcha-script")) {
            const script = document.createElement("script");
            script.id = "google-recaptcha-script";
            script.src = "https://www.google.com/recaptcha/api.js?onload=onRecaptchaScriptLoad&render=explicit";
            script.async = true;
            script.defer = true;
            document.head.appendChild(script);
        }
    }, []);
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!recaptchaToken) {
            setErrorMessage("Verifique o reCAPTCHA.");
            return;
        }

        const success = await login({
            email,
            password,
            recaptcha_token: recaptchaToken,
            setErrorMessage
        });

        if (success) {
            setLogin(false);
            setCheckUser(true)
        }
    };
    if (terms) {
        return <Terms setTerms={setTerms} />
    }
    return (
        <>
            <section className="Login relative  flex flex-col p-2! items-center justify-center w-full min-h-screen">
                <div className="background absolute inset-0 z-0">
                    <DotGrid
                        dotSize={5}
                        gap={24}
                        baseColor="#343B4A"
                        activeColor="#818CF8"
                        glow={2}
                        strength={2}
                        opacity={0.65}
                    />

                </div>
                <form onSubmit={handleSubmit} className="relative z-10 flex flex-col p-6 gap-3 bg-slate-900 rounded-xl">

                    <h1 className="text-white text-2xl font-bold">
                        Login
                    </h1>

                    <p className="text-gray-300">
                        Coloque as informações da sua conta
                    </p>

                    <input
                        type="email"
                        placeholder="Digite seu Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        type="password"
                        placeholder="Digite sua Senha"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    <div className="flex w-full min-w-0 items-center gap-2">
                        <input
                            type="checkbox"
                            name="terms"
                            id="terms"
                            required
                            style={{
                                width: 17,
                                height: 17,
                                minWidth: 17,
                                flex: "0 0 17px",
                                padding: 0,
                                margin: 0
                            }}
                        />

                        <label htmlFor="terms" className="min-w-0 flex-1 text-[11px] leading-tight text-gray-400 cursor-pointer">
                            Concordo com os <span className="text-[var(--primary)] cursor-pointer" onClick={() => setTerms(true)}>Termos e Políticas</span> do SafePing.
                        </label>
                    </div>
                    <div className="recaptcha-wrapper">
                        <button
                            type="button"
                            className="recaptcha-check"
                            onClick={handleRecaptcha}
                            disabled={
                                !recaptchaReady ||
                                recaptchaLoading ||
                                !!recaptchaToken
                            }
                        >
                            <span
                                className={`recaptcha-checkbox ${recaptchaToken ? "verified" : ""
                                    }`}
                            >
                                {recaptchaLoading ? (
                                    <span className="recaptcha-spinner" />
                                ) : recaptchaToken ? (
                                    "✓"
                                ) : null}
                            </span>

                            <span className="recaptcha-label">
                                {recaptchaLoading
                                    ? "Verificando..."
                                    : recaptchaToken
                                        ? "Verificado"
                                        : "Não sou um robô"}
                            </span>

                            <span className="recaptcha-brand">
                                <img
                                    src="https://www.gstatic.com/recaptcha/api2/logo_48.png"
                                    alt="reCAPTCHA"
                                />
                                <small>reCAPTCHA</small>
                            </span>
                        </button>

                        <div id="recaptcha-invisible" />


                    </div>
                    <button type="submit">Enviar</button>
                    <div className="divider">
                        <span>ou</span>
                    </div>
                    <GoogleButton
                        onSuccess={async (credential) => {
                            const success = await loginGoogle({
                                credential,
                                setErrorMessage
                            });

                            if (success) {
                                setLogin(false);
                                setCheckUser(true)
                            }
                        }}
                    />
                    <p className='text-white! text-[12.5px]! text-center'>Não tem conta? <span className='text-[var(--primary)] cursor-pointer' onClick={() => setLogin(false)}>Cadastre-se</span></p>

                    <p className="recaptcha-legal">
                        Protegido pelo reCAPTCHA. Aplicam-se a
                        <a
                            href="https://policies.google.com/privacy"
                            target="_blank"
                            rel="noreferrer"
                        >
                            {" "}Política de Privacidade
                        </a>
                        {" "}e os
                        <a
                            href="https://policies.google.com/terms"
                            target="_blank"
                            rel="noreferrer"
                        >
                            {" "}Termos de Serviço
                        </a>
                        {" "}do Google.
                    </p>
                </form>
            </section>
        </>
    )
}