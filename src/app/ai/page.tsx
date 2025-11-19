import ChatInterface from "@/components/ai/ChatInterface"

export default function AIPage() {
    return (
        <div className="container mx-auto py-10 px-4 max-w-4xl">
            <div className="mb-8 text-center">
                <h1 className="text-4xl font-bold tracking-tight mb-4">AI Assistant</h1>
                <p className="text-muted-foreground">
                    Your intelligent partner for complex engineering problems.
                </p>
            </div>

            <ChatInterface />
        </div>
    )
}
