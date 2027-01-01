import type { Dispatch, SetStateAction } from "react"

interface loginGoogleType {
    credential: string
    setErrorMessage: Dispatch<SetStateAction<string>>
}

export default async function loginGoogle({
    credential,
    setErrorMessage
}: loginGoogleType) {
    try {
        const response = await fetch(`${import.meta.env.VITE_API_URL}/login/google`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            credentials: "include",
            body: JSON.stringify({
                credential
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