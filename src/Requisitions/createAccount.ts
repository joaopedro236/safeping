
import type { Dispatch, SetStateAction } from "react";

interface AccountData {
  name: string;
  email: string;
  password: string;
  recaptcha_token: string;
}

interface CreateAccountProps {
  data: AccountData;
  setLoading: Dispatch<SetStateAction<boolean>>;
  setErrorMessage: Dispatch<SetStateAction<string>>;
  setCheckUser: Dispatch<SetStateAction<boolean>>;
  skipCheckUser?: boolean;
}

export default async function createAccountRequisition({
  data,
  setLoading,
  setErrorMessage,
  setCheckUser,
  skipCheckUser = false
}: CreateAccountProps) {
  try {
    setLoading(true);
    setErrorMessage("");

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/createAccount`,
      {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      }
    );

    const responseData = await response.json();

    if (!response.ok || responseData?.Error) {
      setErrorMessage(responseData?.Error || "Erro ao criar conta.");
      return false;
    }

    if (responseData?.Status) {
      if (!skipCheckUser) setCheckUser(true);
      return true;
    }

    return false;
  } catch (error) {
    console.error(error);
    setErrorMessage("Não foi possível conectar à API para criar a conta.");
    return false;
  } finally {
    setLoading(false);
  }
}
