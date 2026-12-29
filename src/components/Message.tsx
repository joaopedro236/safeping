
import { useState, useEffect, useRef, type FormEvent } from "react"
import { Send } from "lucide-react"

import EmojiPicker, { type EmojiClickData, Theme as EmojiTheme } from "emoji-picker-react"
import { GifPicker } from "gif-picker-react"
import { Klipy } from "gif-picker-react/providers/klipy"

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
}

interface ChatMessage {
    id: number
    user_id: string
    text: string
    created_at: string
    gif: string | null
}

export default function Message({ userInfo, selectedUser }: Props) {
    const [isTyping, setIsTyping] = useState(false)
    const [message, setMessage] = useState("")
    const [messages, setMessages] = useState<ChatMessage[]>([])
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const [startOptions, setStartOptions] = useState<number | null>(null)

    const [showEmoji, setShowEmoji] = useState(false)
    const [showGif, setShowGif] = useState(false)
    const [showOptions, setShowOptions] = useState(false)
    const [selectedGifUrl, setSelectedGifUrl] = useState<any | null>(null)

    const bottomRef = useRef<HTMLDivElement>(null)
    const ws = useRef<WebSocket | null>(null)

    const roomId = [userInfo.id, selectedUser.id].sort().join("_")

    const startClick = (id: number) => {
        if (timerRef.current) {
            clearTimeout(timerRef.current)
        }

        timerRef.current = setTimeout(() => {
            setStartOptions(id)
        }, 600)
    }

    const cancelClick = () => {
        if (timerRef.current) {
            clearTimeout(timerRef.current)
            timerRef.current = null
        }
    }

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

        setMessages(prev => [
            ...prev,
            {
                id: Date.now() + Math.random(),
                user_id: userInfo.id,
                text,
                created_at: new Date().toLocaleTimeString("pt-BR", {
                    timeZone: "America/Sao_Paulo",
                    hour: "2-digit",
                    minute: "2-digit"
                }),
                gif: gifUrl || null,
            }
        ])

        setMessage("")
        setSelectedGifUrl(null)
    }

    const handleEmojiClick = (emojiData: EmojiClickData) => {
        setMessage(prev => prev + emojiData.emoji)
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

                <header className="flex h-[72px] shrink-0 items-center border-b border-[#222] px-8">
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
                                                variant="muted"
                                                className="max-w-full"
                                            >
                                                <BubbleContent
                                                    tabIndex={0}
                                                    onPointerDown={() => startClick(item.id)}
                                                    onPointerUp={cancelClick}
                                                    onPointerLeave={cancelClick}
                                                    onPointerCancel={cancelClick}
                                                    onContextMenu={(e) => {
                                                        e.preventDefault()
                                                        setStartOptions(item.id)
                                                    }}
                                                    className={`
                                                            select-none
                                                            touch-none
                                                            [-webkit-touch-callout:none]
                                                            [-webkit-user-select:none]
                                                            [user-select:none]
                                                            outline-none
                                                            rounded-[20px]
                                                            px-5 py-3
                                                            text-[15px]
                                                            cursor-pointer
                                                            leading-7
                                                            ${isMine
                                                            ? "!bg-[#292929] !text-[#f5f5f5]"
                                                            : "!bg-[#1c1c1c] !text-[#e8e8e8]"
                                                        }
                                                        `}
                                                >
                                                    {item.gif && (
                                                        <img
                                                            src={item.gif}
                                                            alt="GIF"
                                                            className="mt-2 max-h-[250px] max-w-full rounded-xl object-contain"
                                                        />
                                                    )}
                                                    {item.text && (
                                                        <p className="whitespace-pre-wrap break-words">
                                                            {item.text}
                                                        </p>
                                                    )}
                                                </BubbleContent>
                                            </Bubble>

                                            <p className="text-xs text-gray-500">
                                                {item.created_at?.slice(11, 16) || item.created_at}
                                            </p>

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
                                src={selectedGifUrl?.imageUrl}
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
                                width="20"
                                height="20"
                                fill="#8696a0"
                            >
                                <path d="M9.153 11.603c.795 0 1.439-.879 1.439-1.962s-.644-1.962-1.439-1.962-1.439.879-1.439 1.962 1.439 1.962 1.439 1.962zm-3.204 1.362c-.026-.307-.131 5.218 6.063 5.551 6.066-.25 6.066-5.551 6.066-5.551-6.078 1.416-12.129 0-12.129 0zm11.363 1.108s-.669 1.959-5.051 1.959c-3.505 0-5.388-1.164-5.607-1.959 0 0 5.912 1.055 10.658 0zm-4.712-11.954c-5.273 0-9.381-3.886-9.381-9.159s3.942-9.548 9.215-9.548 9.548 4.275 9.548 9.548c-.001 5.272-4.109 9.159-9.382 9.159z" />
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
