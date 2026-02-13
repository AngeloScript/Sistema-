import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { useStore } from '@/store/useStore';
import { ArrowRight, Bot, Sparkles, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

export function ImmersiveChat() {
    const { globalChat, addGlobalChatMessage } = useStore();
    const [inputValue, setInputValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll to bottom
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [globalChat]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        addGlobalChatMessage({
            sender: 'human',
            content: inputValue,
        });

        // Simulate sophisticated AI response
        setTimeout(() => {
            addGlobalChatMessage({
                sender: 'agent',
                content: "I'm analyzing your request against real-time data from 4 squads. Give me a moment to synthesize the optimal strategy.",
            });
        }, 800);

        setInputValue('');
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const quickPrompts = [
        "Analyze Q3 Revenue Forecast",
        "Show active funnels",
        "Optimize Growth Squad workflow",
        "Generate performance report"
    ];

    return (
        <div className="flex flex-col h-full max-w-4xl mx-auto relative">

            {/* Empty State / Hero */}
            {globalChat.length === 0 && (
                <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in zoom-in duration-700">
                    <div className="relative">
                        <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-emerald-500 to-sky-500 opacity-30 blur-xl animate-pulse" />
                        <div className="relative bg-white p-4 rounded-full shadow-2xl border border-zinc-100">
                            <Bot className="w-16 h-16 text-zinc-900" />
                        </div>
                    </div>

                    <div className="space-y-4 max-w-lg">
                        <h1 className="text-4xl font-bold tracking-tighter text-zinc-900">
                            How can I accelerate your <span className="text-emerald-500">growth</span> today?
                        </h1>
                        <p className="text-zinc-500 text-lg">
                            Orchestrate agents, analyze funnels, and optimize workflows with natural language.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-2xl px-4">
                        {quickPrompts.map((prompt, i) => (
                            <button
                                key={i}
                                onClick={() => setInputValue(prompt)}
                                className="group flex items-center justify-between p-4 text-left bg-white border border-zinc-200 hover:border-emerald-400 hover:shadow-md rounded-xl transition-all duration-300"
                            >
                                <span className="text-sm font-medium text-zinc-700 group-hover:text-emerald-700">{prompt}</span>
                                <ArrowRight className="w-4 h-4 text-zinc-300 group-hover:text-emerald-500 transform group-hover:translate-x-1 transition-transform" />
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Chat History */}
            {globalChat.length > 0 && (
                <div className="flex-1 overflow-y-auto p-4 space-y-6 scroll-smooth" ref={scrollRef}>
                    {globalChat.map((msg) => (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={msg.id}
                            className={cn("flex gap-4 max-w-3xl mx-auto", msg.sender === 'human' ? "flex-row-reverse" : "flex-row")}
                        >
                            <Avatar className="w-10 h-10 border border-zinc-100 shadow-sm shrink-0">
                                {msg.sender === 'human' ? (
                                    <AvatarFallback className="bg-zinc-900 text-white"><User className="w-5 h-5" /></AvatarFallback>
                                ) : (
                                    <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-emerald-600 text-white"><Bot className="w-5 h-5" /></AvatarFallback>
                                )}
                            </Avatar>

                            <div className={cn("flex flex-col", msg.sender === 'human' ? "items-end" : "items-start")}>
                                <div className={cn(
                                    "p-5 rounded-2xl text-base shadow-sm leading-relaxed",
                                    msg.sender === 'human'
                                        ? "bg-zinc-900 text-zinc-50 rounded-tr-sm"
                                        : "bg-white border border-zinc-100 text-zinc-800 rounded-tl-sm"
                                )}>
                                    {msg.content}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                    <div className="h-4" /> {/* Spacer */}
                </div>
            )}

            {/* Input Area */}
            <div className="p-4 pb-6 w-full max-w-3xl mx-auto sticky bottom-0 bg-transparent">
                <div className={cn(
                    "relative flex items-center bg-white rounded-2xl shadow-2xl transition-all duration-300 border-2",
                    isFocused ? "border-emerald-500 ring-4 ring-emerald-500/10" : "border-zinc-100"
                )}>
                    <div className="pl-4 text-zinc-400">
                        <Sparkles className={cn("w-5 h-5 transition-colors", isFocused ? "text-emerald-500" : "text-zinc-300")} />
                    </div>
                    <Input
                        className="flex-1 border-none shadow-none focus-visible:ring-0 text-lg py-6 bg-transparent placeholder:text-zinc-300"
                        placeholder="Ask anything..."
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setIsFocused(false)}
                    />
                    <div className="pr-2">
                        <Button
                            size="icon"
                            onClick={handleSend}
                            disabled={!inputValue.trim()}
                            className={cn(
                                "h-10 w-10 rounded-xl transition-all duration-300",
                                inputValue.trim() ? "bg-emerald-500 hover:bg-emerald-600 text-white" : "bg-zinc-100 text-zinc-300"
                            )}
                        >
                            <ArrowRight className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
                <div className="text-center mt-3 text-xs text-zinc-400 font-medium tracking-wide">
                    Powered by AIOS • Growth Squad Active
                </div>
            </div>
        </div>
    );
}
