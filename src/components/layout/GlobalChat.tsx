'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
    SheetFooter
} from '@/components/ui/sheet';
import { useStore } from '@/store/useStore';
import { Send, Paperclip, MessageSquare, Bot, User, FileText, Image as ImageIcon, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

export function GlobalChat() {
    const { globalChat, addGlobalChatMessage } = useStore();
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [isUploading, setIsUploading] = useState(false);
    const scrollRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [globalChat, isOpen]);

    const handleSend = () => {
        if (!inputValue.trim() && uploadedFiles.length === 0) return;

        // Process files if any
        const attachments = uploadedFiles.map(file => ({
            name: file.name,
            size: (file.size / 1024).toFixed(2) + ' KB',
            type: file.type.startsWith('image/') ? 'IMAGE' : 'FILE'
        }));

        addGlobalChatMessage({
            sender: 'human',
            content: inputValue,
            attachments: attachments.length > 0 ? attachments : undefined
        });

        // Simulate Agent Response
        setTimeout(() => {
            addGlobalChatMessage({
                sender: 'agent',
                content: "I've received your message" + (attachments.length > 0 ? ` and analyzed ${attachments.length} file(s).` : ".") + " How can I assist you with the dashboard data?",
            });
        }, 1000);

        setInputValue('');
        setUploadedFiles([]);
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setUploadedFiles(prev => [...prev, ...Array.from(e.target.files!)]);
        }
    };

    const removeFile = (index: number) => {
        setUploadedFiles(prev => prev.filter((_, i) => i !== index));
    };

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
                <Button
                    className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-2xl bg-zinc-900 border-2 border-emerald-500 hover:bg-zinc-800 z-50 transition-all hover:scale-110"
                    size="icon"
                >
                    <MessageSquare className="h-6 w-6 text-emerald-400" />
                    <span className="sr-only">Open Chat</span>
                    {globalChat.length > 0 && <span className="absolute -top-1 -right-1 h-4 w-4 bg-emerald-500 rounded-full border-2 border-zinc-900" />}
                </Button>
            </SheetTrigger>
            <SheetContent className="w-[400px] sm:w-[540px] flex flex-col p-0 border-l border-zinc-200 bg-white">
                <SheetHeader className="p-4 border-b bg-zinc-50/50">
                    <SheetTitle className="flex items-center gap-2 text-zinc-900">
                        <Bot className="w-5 h-5 text-emerald-600" />
                        GS Command Center
                    </SheetTitle>
                </SheetHeader>

                <div className="flex-1 overflow-hidden relative bg-white">
                    <ScrollArea className="h-full p-4" ref={scrollRef}>
                        <div className="space-y-6 pb-4">
                            {globalChat.length === 0 && (
                                <div className="flex flex-col items-center justify-center h-[300px] text-zinc-400 gap-4">
                                    <Bot className="w-12 h-12 opacity-20" />
                                    <p className="text-sm">Upload files or ask about dashboard metrics...</p>
                                </div>
                            )}

                            {globalChat.map((msg) => (
                                <div key={msg.id} className={cn("flex gap-3", msg.sender === 'human' ? "flex-row-reverse" : "flex-row")}>
                                    <Avatar className="w-8 h-8 mt-1 border border-zinc-100">
                                        {msg.sender === 'human' ? (
                                            <AvatarFallback className="bg-zinc-900 text-white"><User className="w-4 h-4" /></AvatarFallback>
                                        ) : (
                                            <AvatarFallback className="bg-emerald-100 text-emerald-700">AI</AvatarFallback>
                                        )}
                                    </Avatar>

                                    <div className={cn("flex flex-col max-w-[85%]", msg.sender === 'human' ? "items-end" : "items-start")}>
                                        <div className={cn(
                                            "p-3 rounded-2xl text-sm shadow-sm",
                                            msg.sender === 'human'
                                                ? "bg-zinc-900 text-zinc-50 rounded-tr-sm"
                                                : "bg-white border border-zinc-100 text-zinc-800 rounded-tl-sm"
                                        )}>
                                            {msg.content}

                                            {/* Attachments Display */}
                                            {msg.attachments && msg.attachments.length > 0 && (
                                                <div className="mt-3 space-y-2">
                                                    {msg.attachments.map((file, idx) => (
                                                        <div key={idx} className="flex items-center gap-3 bg-black/5 p-2 rounded-lg text-xs">
                                                            <div className="bg-white p-1.5 rounded-md shadow-sm text-zinc-500">
                                                                {file.type === 'IMAGE' ? <ImageIcon className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                                                            </div>
                                                            <div className="flex-1 overflow-hidden">
                                                                <div className="font-medium truncate">{file.name}</div>
                                                                <div className="text-[10px] opacity-70">{file.size}</div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        <span className="text-[10px] text-zinc-400 mt-1 px-1">
                                            {formatDistanceToNow(new Date(msg.timestamp), { addSuffix: true })}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                </div>

                <SheetFooter className="p-0">
                    <div className="w-full flex flex-col border-t bg-white">
                        {/* File Preview Area */}
                        {uploadedFiles.length > 0 && (
                            <div className="flex gap-2 p-2 px-4 overflow-x-auto bg-zinc-50 border-b">
                                {uploadedFiles.map((file, i) => (
                                    <div key={i} className="relative group flex-shrink-0">
                                        <div className="h-12 w-12 rounded bg-white border flex items-center justify-center text-zinc-400">
                                            {file.type.startsWith('image/') ? <ImageIcon className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                                        </div>
                                        <button
                                            onClick={() => removeFile(i)}
                                            className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
                                        >
                                            <X className="w-3 h-3" />
                                        </button>
                                        <span className="text-[9px] w-12 truncate block text-center mt-0.5 text-zinc-500">{file.name}</span>
                                    </div>
                                ))}
                            </div>
                        )}

                        <form className="flex w-full items-end gap-2 p-3 bg-white" onSubmit={(e) => { e.preventDefault(); handleSend(); }}>
                            <div className="flex gap-2">
                                <input
                                    type="file"
                                    multiple
                                    className="hidden"
                                    ref={fileInputRef}
                                    onChange={handleFileSelect}
                                />
                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    className="text-zinc-400 hover:text-emerald-600 h-10 w-10 shrink-0"
                                    onClick={() => fileInputRef.current?.click()}
                                >
                                    <Paperclip className="w-5 h-5" />
                                </Button>
                            </div>

                            <Input
                                placeholder="Type a message..."
                                className="flex-1 bg-zinc-50 border-zinc-200 focus-visible:ring-emerald-500 min-h-[40px]"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={handleKeyDown}
                            />

                            <Button
                                type="submit"
                                size="icon"
                                className="h-10 w-10 shrink-0 bg-zinc-900 hover:bg-zinc-800 text-emerald-400"
                                disabled={!inputValue.trim() && uploadedFiles.length === 0}
                            >
                                <Send className="w-4 h-4" />
                            </Button>
                        </form>
                    </div>
                </SheetFooter>
            </SheetContent>
        </Sheet>
    );
}
