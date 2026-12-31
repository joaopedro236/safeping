import type { Dispatch, SetStateAction } from "react"

interface loginType {
    email: string
    password: string
    recaptcha_token: string
    setErrorMessage: Dispatch<SetStateAction<string>>
}

export default async function login({
    email,
    password,
    recaptcha_token,
    setErrorMessage
}: loginType) {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({
                email,
                password,
                recaptcha_token
            })
        });

        const result = await response.json();

        if (!result.Status) {
            setErrorMessage(result.Error);
            return false;
        }

        setErrorMessage("");
        return true;

    } catch (error) {
        setErrorMessage("Erro ao conectar com o servidor.");
        return false;
    }
}