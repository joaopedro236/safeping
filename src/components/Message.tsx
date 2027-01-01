import Linkify from "linkify-react"
import { useState, useEffect, useRef, type FormEvent } from "react"
import { Send } from "lucide-react"

import EmojiPicker, { type EmojiClickData, Theme as EmojiTheme } from "emoji-picker-react"
import { GifPicker } from "gif-picker-react"
import { Klipy } from "gif-picker-react/providers/klipy"
import { type Dispatch, type SetStateAction } from 'react'
import {
    Avatar,
    AvatarImage,
    AvatarFallback
} from "@/components/ui/avatar"

import {
    Bubble,
    BubbleContent,
    BubbleGroup
} from "@/components/ui/bubble"

import { Button } from "@/components/ui/button"

import {
    Marker,
    MarkerContent
} from "@/components/ui/marker"
import blockRequisition from "@/Requisitions/block"
import {
    Message as MessageItem,
    MessageGroup,
    MessageAvatar,
    MessageContent,
    MessageHeader
} from "@/components/ui/message"

interface Props {
    userInfo: {
        id: string
        name: string
        image_url: string | null
    }
    selectedUser: {
        id: string
        name: string
        image_url: string | null
    }
    setSection: Dispatch<SetStateAction<string>>
    setErrorMessage: Dispatch<SetStateAction<string>>
}

interface ChatMessage {
    id: number
    user_id: string
    text: string
    created_at: string
    gif: string | null
}

export default function Message({ userInfo, selectedUser, setSection, setErrorMessage }: Props) {
    const [isTyping, setIsTyping] = useState(false)
    const [message, setMessage] = useState("")

    const [messages, setMessages] = useState<ChatMessage[]>([])
    const [startOptions, setStartOptions] = useState<number | null>(null)

    const [showEmoji, setShowEmoji] = useState(false)
    const [showGif, setShowGif] = useState(false)
    const [showOptions, setShowOptions] = useState(false)
    const [selectedGifUrl, setSelectedGifUrl] = useState<any | null>(null)

    const bottomRef = useRef<HTMLDivElement>(null)
    const ws = useRef<WebSocket | null>(null)
    const [loading, setLoading] = useState(false)
    const roomId = [userInfo.id, selectedUser.id].sort().join("_")

    useEffect(() => {
        const wsBaseUrl = import.meta.env.VITE_API_URL.replace(/^http/, "ws")
        const socket = new WebSocket(`${wsBaseUrl}/ws/${roomId}/${userInfo.id}/${selectedUser.id}`)

        ws.current = socket

        socket.onmessage = (event) => {
            const data = JSON.parse(event.data)

            if (data.type === "typing") {
                setIsTyping(data.typing)
                return
            }

            if (data.type === "history") {
                setMessages(
                    data.messages.map((item: any) => ({
                        id: item.id,
                        user_id: String(item.sender_id),
                        text: item.content,
                        created_at: item.created_at,
                        gif: item.gif,
                    }))
                )
            }

            if (data.type === "delete" && data.Status) {
                setMessages(prev => prev.filter(msg => msg.id !== data.id))
                return
            }

            if (data.type === "message") {
                setMessages(prev => [
                    ...prev,
                    {
                        id: data.id,
                        user_id: String(data.sender_id),
                        text: data.message,
                        created_at: data.created_at.slice(11, 16),
                        gif: data.gif,
                    }
                ])
            }
        }

        return () => {
            socket.close()
            ws.current = null
        }
    }, [roomId, userInfo.id, selectedUser.id])

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        })
    }, [messages])

    function handleSend(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const text = message.trim()
        const gifUrl = selectedGifUrl?.imageUrl || selectedGifUrl?.url

        if (!text && !selectedGifUrl) return
        if (ws.current?.readyState !== WebSocket.OPEN) return

        ws.current.send(JSON.stringify({
            type: "typing",
            typing: false
        }))

        ws.current.send(JSON.stringify({
            type: "message",
            message: text || "",
            gif: gifUrl || null
        }))

        setMessage("")
        setSelectedGifUrl(null)
    }

    const handleEmojiClick = (emojiData: EmojiClickData) => {
        setMessage(prev => prev + emojiData.emoji)
    }
    const [copiedId, setCopiedId] = useState<number | null>(null);

    async function handleCopy(id: number, text: string) {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedId(id);
            window.setTimeout(() => setCopiedId(null), 1800);
        } catch {
            setCopiedId(null);
        }
    }

    const deleteMessage = (id: number) => {
        if (!ws.current) return

        ws.current.send(JSON.stringify({
            type: "delete",
            id
        }))
    }

    return (
        <div className="dark flex h-full min-h-screen w-full justify-center overflow-hidden bg-[#0b0b0b] text-white">
            <div className="flex h-full w-full max-w-[1100px] min-h-0 flex-col">

                <header className="flex h-[72px] shrink-0 w-full items-center justify-between border-b border-[#222] px-8">
                    <div className="flex items-center gap-3">

                        <Avatar size="lg">
                            <AvatarImage
                                src={
                                    selectedUser.image_url ||
                                    `https://ui-avatars.com/api/?name=${encodeURIComponent(selectedUser.name)}`
                                }
                            />
                            <AvatarFallback>
                                {selectedUser.name.charAt(0)}
                            </AvatarFallback>
                        </Avatar>

                        <div>
                            <p className="text-[15px] font-semibold">
                                {selectedUser.name}
                            </p>

                            {isTyping && (
                                <p className="text-xs text-gray-500">
                                    digitando...
                                </p>
                            )}
                        </div>
                    </div>
                    <div className='flex items-center gap-2'>


                        <button type="button" className={`btn-block ${loading ? 'loading' : ''}`} onClick={async () => {
                            const isBlocked = await blockRequisition({
                                id: Number(selectedUser.id),
                                name: selectedUser.name,
                                setErrorMessage,
                                setLoading,
                            });
                            if (isBlocked) {
                                setSection('home')
                            }
                        }}>
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                                className="w-6 h-6"
                            >
                                <circle cx="12" cy="12" r="9" />
                                <path d="M5.64 5.64l12.72 12.72" />
                            </svg>
                        </button>
                        <button className="w-6 h-6.5" onClick={() => setSection('home')}>
                            <svg
                                xmlns="http://w3.org"
                                width="24"
                                height="24"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="#E5E7EB"
                                stroke-width="2"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                            >
                                <polyline points="9 18 15 12 9 6"></polyline>
                            </svg>


                        </button>
                    </div>

                </header>

                <main className="flex min-h-0 flex-1 flex-col overflow-y-auto pb-32! px-6 py-8 sm:px-10">

                    <Marker variant="separator" className="mb-6">
                        <MarkerContent>
                            Conversa
                        </MarkerContent>
                    </Marker>

                    <MessageGroup className="gap-5">

                        {messages.map(item => {
                            const isMine = String(item.user_id) === String(userInfo.id)
                            const sender = isMine ? userInfo : selectedUser

                            return (
                                <MessageItem
                                    key={item.id}
                                    align={isMine ? "end" : "start"}
                                    className="gap-3"
                                >
                                    <MessageAvatar>
                                        <Avatar>
                                            <AvatarImage
                                                src={
                                                    sender.image_url ||
                                                    `https://ui-avatars.com/api/?name=${encodeURIComponent(sender.name)}`
                                                }
                                            />
                                            <AvatarFallback>
                                                {sender.name.charAt(0)}
                                            </AvatarFallback>
                                        </Avatar>
                                    </MessageAvatar>

                                    <MessageContent className="max-w-[85%]">

                                        <MessageHeader>
                                            {sender.name}
                                        </MessageHeader>

                                        <BubbleGroup className="relative">

                                            <Bubble
                                                align={isMine ? "end" : "start"}
                                                variant="default"
                                                className="max-w-full"
                                            >
                                                <BubbleContent
                                                    className={`select-none !outline-none !ring-0 !border-0 focus:!outline-none focus:!ring-0 focus:!border-0 ${isMine
                                                        ? "bg-[#3a3a3a]! text-white!"
                                                        : "bg-[#222222]! text-white!"
                                                        }`}
                                                >

                                                    {item.text && (
                                                        <p className="whitespace-pre-wrap break-words">
                                                            <Linkify
                                                                options={{
                                                                    target: "_blank",
                                                                    rel: "noopener noreferrer",
                                                                    className: "text-blue-400 underline hover:text-blue-300"
                                                                }}
                                                            >
                                                                {item.text}
                                                            </Linkify>
                                                        </p>
                                                    )}

                                                    {item.gif && (
                                                        <img
                                                            src={item.gif}
                                                            alt="GIF"
                                                            className="mt-2 max-h-[250px] max-w-full rounded-xl object-contain"
                                                        />
                                                    )}
                                                </BubbleContent>
                                            </Bubble>
                                            <div className="flex items-center gap-3">
                                                <p className="text-xs text-gray-500">
                                                    {item.created_at?.slice(11, 16) || item.created_at}
                                                </p>

                                                {item.text && (
                                                    <button
                                                        type="button"
                                                        onClick={() => handleCopy(item.id, item.text)}
                                                        className="w-4 h-4 cursor-pointer active:scale-90 transition-transform duration-150"
                                                        aria-label="Copiar mensagem"
                                                    >
                                                        <svg
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth={2}
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            className={`w-full h-full transition-all duration-300 ${copiedId === item.id
                                                                    ? "text-white scale-110"
                                                                    : "text-gray-500 hover:text-gray-300"
                                                                }`}
                                                            aria-hidden="true"
                                                        >
                                                            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                                                            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                                        </svg>
                                                    </button>
                                                )}
                                            </div>

                                            {startOptions === item.id && (
                                                <div
                                                    onMouseDown={(e) => e.preventDefault()}
                                                    className="options absolute top-[75px] right-0 z-50 flex flex-col gap-3 rounded-sm bg-[#1f1f1f] p-3! w-max whitespace-nowrap"
                                                >
                                                    <p
                                                        onClick={() => console.log("Editar")}
                                                        className="cursor-pointer"
                                                    >
                                                        Editar mensagem
                                                    </p>

                                                    <p
                                                        onClick={() => console.log("Emoji")}
                                                        className="cursor-pointer"
                                                    >
                                                        Emoji
                                                    </p>

                                                    <p
                                                        onClick={() => {
                                                            deleteMessage(item.id)
                                                            setStartOptions(null)
                                                        }}
                                                        className="cursor-pointer"
                                                    >
                                                        Deletar Mensagem
                                                    </p>
                                                </div>
                                            )}

                                        </BubbleGroup>

                                    </MessageContent>

                                </MessageItem>
                            )
                        })}

                    </MessageGroup>

                    <div ref={bottomRef} />

                </main>

                <form
                    onSubmit={handleSend}
                    className="relative flex shrink-0 flex-col gap-2 border-t border-white/5 p-2"
                >
                    {showGif && (
                        <div className="fixed bottom-20 right-4 z-[100]">
                            <GifPicker
                                provider={Klipy(import.meta.env.VITE_KLIPY_API_KEY)}
                                onGifClick={(gif) => {
                                    setSelectedGifUrl(gif)
                                    setShowGif(false)
                                }}
                            />
                        </div>
                    )}

                    {showEmoji && (
                        <div className="fixed bottom-20 right-4 z-[100]">
                            <EmojiPicker
                                onEmojiClick={(emojiData) => {
                                    handleEmojiClick(emojiData)
                                    setShowEmoji(false)
                                }}
                                theme={EmojiTheme.DARK}
                                searchPlaceholder="Buscar emoji..."
                                width={320}
                                height={350}
                            />
                        </div>
                    )}

                    {selectedGifUrl && (
                        <div className="relative mb-3 ml-14 w-fit">
                            <img
                                src={selectedGifUrl?.imageUrl || selectedGifUrl?.url}
                                alt={selectedGifUrl?.description}
                                className="max-h-[180px] max-w-[220px] rounded-xl object-contain border border-white/10"
                            />
                            <button
                                type="button"
                                onClick={() => setSelectedGifUrl(null)}
                                className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-[#333] text-white hover:bg-red-500"
                            >
                                ×
                            </button>
                        </div>
                    )}

                    <div className="flex items-center gap-2">
                        {showOptions && (
                            <div className="absolute bottom-full left-2 mb-3 w-48 rounded-xl border border-white/15 bg-[#020305] shadow-2xl p-2! z-[100]">
                                <p className="px-3! py-1! text-xs text-white/50">
                                    Escolha uma opção
                                </p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowOptions(false)
                                        setShowGif(prev => !prev)
                                        setShowEmoji(false)
                                    }}
                                    className="flex w-full items-center gap-3 rounded-lg px-3! py-2.5! text-sm text-white hover:bg-white/5 transition"
                                >
                                    <span className="text-lg">🎞️</span>
                                    GIF
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowOptions(false)
                                        setShowEmoji(prev => !prev)
                                        setShowGif(false)
                                    }}
                                    className="flex w-full items-center gap-3 rounded-lg px-3! py-2.5! text-sm text-white hover:bg-white/5 transition"
                                >
                                    <span className="text-lg">😀</span>
                                    Emoji
                                </button>
                            </div>
                        )}
                        <button
                            type="button"
                            onClick={() => setShowOptions(prev => !prev)}
                            className="size-11 max-[500px]:size-10! flex items-center justify-center cursor-pointer border border-white/15 rounded-full hover:bg-white/5 transition"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                className="size-5 fill-[#8696a0]"
                                aria-hidden="true"
                            >
                                <path d="M9.153 11.603c.795 0 1.439-.879 1.439-1.962s-.644-1.962-1.439-1.962-1.439.879-1.439 1.962 1.439 1.962 1.439 1.962zm-3.204 1.362c-.026-.307-.131 5.218 6.063 5.551 6.066-.25 6.066-5.551 6.066-5.551-6.078 1.416-12.129 0-12.129 0zm11.363 1.108s-.669 1.959-5.051 1.959c-3.505 0-5.388-1.164-5.607-1.959 0 0 5.912 1.055 10.658 0zM11.804 1.011C5.609 1.011.978 6.033.978 12.228s4.826 10.761 11.021 10.761S23.02 18.423 23.02 12.228c.001-6.195-5.021-11.217-11.216-11.217zM12 21.354c-5.273 0-9.381-3.886-9.381-9.159s3.942-9.548 9.215-9.548 9.548 4.275 9.548 9.548c-.001 5.272-4.109 9.159-9.382 9.159zm3.108-9.751c.795 0 1.439-.879 1.439-1.962s-.644-1.962-1.439-1.962-1.439.879-1.439 1.962 1.439 1.962 1.439 1.962z" />
                            </svg>
                        </button>


                        <input
                            type="text"
                            value={message}
                            onChange={(e) => {
                                setMessage(e.target.value)

                                if (ws.current?.readyState === WebSocket.OPEN) {
                                    ws.current.send(JSON.stringify({
                                        type: "typing",
                                        typing: e.target.value.length > 0
                                    }))
                                }
                            }}
                            placeholder="Digite sua mensagem..."
                            className="h-11 min-w-0 flex-1 bg-transparent px-3 text-[16px] text-white outline-none placeholder:text-[#858585]"
                        />

                        <Button
                            type="submit"
                            disabled={!message.trim() && !selectedGifUrl}
                            size="icon-lg"
                            className="size-13 max-[500px]:size-10! cursor-pointer mr-2! rounded-full bg-white text-black hover:bg-[#ddd]"
                        >
                            <Send size={19} />
                        </Button>
                    </div>
                </form>

            </div>
        </div>
    )
}
