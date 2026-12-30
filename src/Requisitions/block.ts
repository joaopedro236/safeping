import type { Dispatch, SetStateAction } from "react"
interface userInterface {
    id: number
    name: string
    setErrorMessage: Dispatch<SetStateAction<string>>
    setLoading: Dispatch<SetStateAction<boolean>>
}
export default async function blockRequisition({ id, name, setErrorMessage, setLoading }: userInterface) {
    try {
        setLoading(true)
        const response = await fetch(`${import.meta.env.VITE_API_URL}/block`, {
            credentials: 'include',
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                'id': Number(id),
                'name': name

            })
        })
        const data = await response.json()
        if (data?.Error) {
            setErrorMessage(data?.Error)
        }
        if (data?.Status) {
            return true
        }
    } catch (error) {
        setErrorMessage(error instanceof Error ? error.message : String(error))

    } finally {
        setLoading(false)
    }
}