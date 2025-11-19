"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { BrainCircuit, Send, User, Bot } from "lucide-react"

interface Message {
    role: 'user' | 'assistant'
    content: string
}

export default function ChatInterface() {
    const [messages, setMessages] = React.useState<Message[]>([
        { role: 'assistant', content: 'Hello! I am your Traffic Engineering Assistant. How can I help you with your project today? I can assist with HCM calculations, simulation setup, or general engineering questions.' }
    ])
    const [input, setInput] = React.useState('')

    const handleSend = () => {
        if (!input.trim()) return

        const newMessages = [...messages, { role: 'user', content: input } as Message]
        setMessages(newMessages)
        setInput('')

        // Mock AI Response
        setTimeout(() => {
            setMessages([...newMessages, {
                role: 'assistant',
                content: "I'm a demo AI right now, but in the full version, I would analyze your query about '" + input + "' using advanced engineering context."
            }])
        }, 1000)
    }

    return (
        <Card className="h-[600px] flex flex-col border-primary/20 shadow-2xl">
            <CardHeader className="border-b border-border/50 bg-secondary/10">
                <div className="flex items-center gap-2">
                    <BrainCircuit className="h-5 w-5 text-primary" />
                    <CardTitle>Engineering Assistant</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="flex-1 p-0 overflow-hidden">
                <ScrollArea className="h-full p-4">
                    <div className="space-y-4">
                        {messages.map((msg, i) => (
                            <div
                                key={i}
                                className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                            >
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                                    {msg.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                                </div>
                                <div className={`rounded-lg p-3 max-w-[80%] text-sm ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-secondary/50'}`}>
                                    {msg.content}
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>
            <CardFooter className="p-4 border-t border-border/50 bg-background">
                <form
                    className="flex w-full gap-2"
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                >
                    <Input
                        placeholder="Ask about saturation flow, signal timing..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        className="flex-1"
                    />
                    <Button type="submit" size="icon">
                        <Send className="h-4 w-4" />
                    </Button>
                </form>
            </CardFooter>
        </Card>
    )
}
