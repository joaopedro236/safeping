import DotGrid from '../../components/DotGrid.jsx'
import zxcvbn from "zxcvbn";
import GoogleButton from '../../Services/GoogleButton'
import './Register.css'
import createAccountRequisition from "../../Requisitions/createAccount";
import { useState, useEffect, useRef, type Dispatch, type SetStateAction, type FormEvent } from 'react';
import createAccountGoogleRequisition from "../../Requisitions/createAccountGoogle";
import Terms from '../Terms/Terms.js';
import { createUserWithEmailAndPassword, sendEmailVerification } from "firebase/auth";
import { auth } from "../../Services/firebase";
import Login from '../Login/Login.js'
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


interface registerProps {
    setErrorMessage: Dispatch<SetStateAction<string>>;
    setCheckUser: Dispatch<SetStateAction<boolean>>;
}
export default function Register({ setErrorMessage, setCheckUser }: registerProps) {
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const [pendingData, setPendingData] = useState<any>(null);

    const passwordStrength = zxcvbn(password).score;
    const strengthLabels = [
        "Muito fraca",
        "Fraca",
        "Razoável",
        "Forte",
        "Muito forte",
    ];

    const [recaptchaToken, setRecaptchaToken] = useState<string | null>(null);
    const [recaptchaReady, setRecaptchaReady] = useState(false);
    const [recaptchaLoading, setRecaptchaLoading] = useState(false);
    const [terms, setTerms] = useState(false)
    const recaptchaWidget = useRef<number | null>(null);
    const [login, setLogin] = useState(false)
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
    }; const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (passwordStrength < 3 || !recaptchaToken) return;

        const formValues = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
        setLoading(true);

        try {
            const { user } = await createUserWithEmailAndPassword(auth, formValues.email, formValues.password);
            await sendEmailVerification(user);
            setPendingData({ ...formValues, recaptcha_token: recaptchaToken });
        } catch {
            setErrorMessage("E-mail inválido ou já em uso.");
        } finally {
            setLoading(false);
        }
    };

    const handleConfirm = async () => {
        await auth.currentUser?.reload();
        if (auth.currentUser?.emailVerified) {
            await createAccountRequisition({ data: pendingData, setLoading, setErrorMessage, setCheckUser });
        } else {
            setErrorMessage("Confirme o link no e-mail primeiro.");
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
    if (login) {
        return <Login setLogin={setLogin} setErrorMessage={setErrorMessage} setCheckUser={setCheckUser}/>;
    }
    if (terms) {
        return <Terms setTerms={setTerms} />
    }
    return (
        <>

            <section className={`Register ${login ? 'hidden!' : 'flex'} flex-col items-center justify-center`}>
                <div className="background">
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
                {pendingData ? (
                    <div className="verification-card">
                        <div className="verification-icon">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <rect x="3" y="5" width="18" height="14" rx="2" />
                                <path d="m3 7 9 6 9-6" />
                            </svg>
                        </div>

                        <div className="verification-header">
                            <h1>Verifique seu e-mail</h1>
                            <p>
                                Enviamos um link de confirmação para seu endereço de e-mail.
                                Acesse sua caixa de entrada e confirme sua conta para continuar.
                            </p>
                        </div>

                        <button
                            type="button"
                            className="verification-button"
                            onClick={handleConfirm}
                        >
                            Já confirmei meu e-mail
                        </button>

                        <span className="verification-footer">
                            Não encontrou o e-mail? Verifique também sua caixa de spam.
                        </span>
                    </div>
                ) : (
                    <form onSubmit={handleSubmit}>
                        <header className="form-header">
                            <h1>Crie sua conta</h1>
                            <p>Preencha os campos abaixo para começar.</p>
                        </header >
                        <input type="text" name="name" id="name" placeholder='Coloque seu nome' required />
                        <input type="email" name="email" id="email" placeholder='Coloque seu email' required />
                        <input type="password" name="password" onChange={(e) => setPassword(e.target.value)} required value={password} id="password" placeholder='Coloque Sua Senha' />
                        {
                            password && (
                                <div className="w-full text-left flex flex-col gap-2">
                                    <div className="flex gap-1 mt-2">
                                        {[0, 1, 2, 3].map((level) => (
                                            <div
                                                key={level}
                                                className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${level < passwordStrength
                                                    ? [
                                                        "bg-red-400",
                                                        "bg-red-600",
                                                        "bg-red-700",
                                                        "bg-green-500",
                                                    ][passwordStrength - 1]
                                                    : "bg-gray-300"
                                                    }`}
                                            />
                                        ))}
                                    </div>

                                    <p className="text-xs mt-1">
                                        Força da senha: {strengthLabels[passwordStrength]}
                                    </p>
                                </div>
                            )
                        }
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
                                Concordo com os <span className="text-[var(--primary)] cursor-pointer" onClick={()=> setTerms(true)}>Termos e Políticas</span> do SafePing.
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

                        <button type="submit" disabled={loading}>{loading ? 'Carregando...' : 'Entrar'}</button>
                        <div className="divider">
                            <span>ou</span>
                        </div>
                        <div className="google-container">

                            <GoogleButton
                                onSuccess={(credential) => {
                                    createAccountGoogleRequisition({
                                        data: { credential },
                                        setLoading,
                                        setErrorMessage,
                                        setCheckUser,

                                    });
                                }}
                            />

                        </div>
                        <p className='text-[12.5px] text-center' onClick={() => setLogin(true)}>Já tem uma conta? <span className='text-[var(--primary)] cursor-pointer'>Login</span></p>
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
                    </form >
                )
                }
            </section >

        </>
    )
}