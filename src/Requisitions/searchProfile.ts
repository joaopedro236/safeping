    import { type Dispatch, type SetStateAction } from "react";
    interface Profile {
        id:string;
        name: string;
        image_url: string | null;
    }

    interface interfaceSearch {
        message: string;
        quantity: number;
        setErrorMessage: Dispatch<SetStateAction<string>>
        setProfiles: Dispatch<SetStateAction<Profile[]>>
    }
    export default async function searchProfileRequisition({ message, quantity, setErrorMessage, setProfiles }: interfaceSearch) {
      
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/searchProfile/${quantity}`, {
                method: 'POST',
                credentials: 'include',
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    message: message ?? ""
                })
            })
            const data = await response.json()
            if (data?.Error) {
                setErrorMessage(data?.Error)
            }
            if (data?.Status) {

                setProfiles(data?.profiles ?? [])
            }
        } catch (error) {
            setErrorMessage(error instanceof Error ? error.message : String(error))
        }
    }