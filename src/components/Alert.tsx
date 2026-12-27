import './alert.css'
import { useEffect,type Dispatch, type SetStateAction } from 'react';
interface Message {
    message: string;
    setMessage:Dispatch<SetStateAction<string>>;
}
export default function Alert({message, setMessage }: Message) {
      
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      setMessage("");
    }, 10000);

    return () => clearTimeout(timer);
  }, [message, setMessage]);

  if (!message) return null;


    return (
        <>
            <div className="alert fixed right-2 bottom-3 z-[999] w-[calc(100%-1rem)]">
                
                <svg xmlns="http://w3.org" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Alerta" role="img">
                    <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2.0 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                </svg>
                <h1>Alerta de error</h1>
                <p>{message}</p>
            </div>
        </>
    )
}
