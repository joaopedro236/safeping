
import { useState, useEffect, useRef, type FormEvent } from "react"
import { Send } from "lucide-react"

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
}

export default function Message({ userInfo, selectedUser }: Props) {
    const [message, setMessage] = useState("")
    const [messages, setMessages] = useState<ChatMessage[]>([])

    const ws = useRef<WebSocket | null>(null)
    const bottomRef = useRef<HTMLDivElement>(null)

    const roomId = [userInfo.id, selectedUser.id].sort().join("_")

    useEffect(() => {
        const socket = new WebSocket(
            `ws://localhost:8000/ws/${roomId}/${userInfo.id}/${selectedUser.id}`
        )

        ws.current = socket

        socket.onmessage = (event) => {
            const data = JSON.parse(event.data)

            if (data.type === "history") {
                setMessages(
                    data.messages.map((item: any) => ({
                        id: item.id,
                        user_id: String(item.sender_id),
                        text: item.content,
                        created_at: item.created_at
                    }))
                )
            }

            if (data.type === "message") {
                setMessages(prev => [
                    ...prev,
                    {
                        id: Date.now() + Math.random(),
                        user_id: String(data.sender_id),
                        text: data.message,

                        created_at: data.created_at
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

        if (!text) return
        if (ws.current?.readyState !== WebSocket.OPEN) return

        ws.current.send(text)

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
                })
            }
        ])

        setMessage("")
    }

    return (
        <div className="dark flex h-full min-h-0 w-full justify-center overflow-hidden bg-[#0b0b0b] text-white"> <div className="flex h-full w-full max-w-[1100px] min-h-0 flex-col">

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
                            <h1 className="text-[15px] font-semibold">
                                {selectedUser.name}
                            </h1>

                            <p className="mt-0.5 text-xs text-[#777]">
                                Conversa
                            </p>
                        </div>

                    </div>
                </header>

                <main className="flex min-h-0 flex-1 flex-col overflow-y-auto px-6 py-8 sm:px-10">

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

                                        <BubbleGroup>
                                            <Bubble
                                                align={isMine ? "end" : "start"}
                                                variant="muted"
                                                className="max-w-full"
                                            >
                                                <BubbleContent
                                                    className={`rounded-[20px] px-5 py-3 text-[15px] leading-7 ${isMine
                                                        ? "!bg-[#292929] !text-[#f5f5f5]"
                                                        : "!bg-[#1c1c1c] !text-[#e8e8e8]"
                                                        }`}
                                                >
                                                    <p className="whitespace-pre-wrap break-words">
                                                        {item.text}
                                                    </p>
                                                </BubbleContent>
                                            </Bubble>
                                            <p className="text-xs text-gray-500">{item.created_at}</p>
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
                    className="shrink-0 px-6 pb-7 pt-4 sm:px-10"
                >
                    <div className="mx-auto flex min-h-[60px] w-full items-center gap-4 lg:rounded-[10px]!  bg-[#202020] px-6 py-3">

                        <input
                            type="text"
                            value={message}
                            onChange={e => setMessage(e.target.value)}
                            placeholder="Digite sua mensagem..."
                            className="h-11 min-w-0 flex-1 bg-transparent lg:rounded-[10px]! px-3! text-[16px] text-white outline-none placeholder:text-[#858585]"
                        />

                        <Button
                            type="submit"
                            disabled={!message.trim()}
                            size="icon-lg"
                            className="size-14 cursor-pointer mr-1  bg-white text-black hover:bg-[#ddd]"
                        >
                            <Send size={19} />
                        </Button>

                    </div>
                </form>

            </div>
        </div>
    )
}
