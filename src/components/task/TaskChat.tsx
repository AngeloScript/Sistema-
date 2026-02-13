'use client';

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Task, Agent } from '@/types';
import { useStore } from '@/store/useStore';
import { Send, Bot, User, Check, X, ShieldAlert } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';

interface TaskChatProps {
    task: Task;
    agent?: Agent;
}

export function TaskChat({ task, agent }: TaskChatProps) {
    const { addChatMessage, updatePermission } = useStore();
    const [inputValue, setInputValue] = useState('');
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [task.chatThread]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        addChatMessage(task.id, {
            taskId: task.id,
            sender: 'human',
            content: inputValue,
            type: 'TEXT'
        });
        setInputValue('');
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    return (
        <Card className="h-[600px] flex flex-col">
            <CardHeader className="bg-slate-50 border-b py-3">
                <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium flex items-center gap-2">
                        <Bot className="w-4 h-4 text-emerald-600" />
                        Chat with {agent?.name || 'Agent'}
                    </CardTitle>
                    {agent?.status === 'WORKING' && (
                        <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 animate-pulse">
                            Online
                        </Badge>
                    )}
                </div>
            </CardHeader>

            <CardContent className="flex-1 p-0 overflow-hidden relative">
                <ScrollArea className="h-full p-4" ref={scrollRef}>
                    <div className="space-y-4">
                        {task.chatThread?.length === 0 && (
                            <div className="text-center text-slate-400 text-sm mt-10">Start the conversation...</div>
                        )}
                        {task.chatThread?.map((msg) => (
                            <div key={msg.id} className={cn("flex gap-3", msg.sender === 'human' ? "flex-row-reverse" : "flex-row")}>
                                <Avatar className="w-8 h-8 mt-1">
                                    {msg.sender === 'human' ? (
                                        <AvatarFallback className="bg-slate-800 text-white"><User className="w-4 h-4" /></AvatarFallback>
                                    ) : (
                                        <AvatarFallback className="bg-emerald-100 text-emerald-700">
                                            {agent?.avatar || 'AI'}
                                        </AvatarFallback>
                                    )}
                                </Avatar>

                                <div className={cn("flex flex-col max-w-[80%]", msg.sender === 'human' ? "items-end" : "items-start")}>
                                    {msg.type === 'PERMISSION_REQUEST' && msg.permissionRequest ? (
                                        <Card className="border-amber-200 bg-amber-50 shadow-sm w-full max-w-sm">
                                            <CardHeader className="p-3 pb-2 flex flex-row gap-2 items-center">
                                                <ShieldAlert className="w-4 h-4 text-amber-600" />
                                                <span className="font-bold text-xs text-amber-800 uppercase tracking-wide">Permission Request</span>
                                            </CardHeader>
                                            <CardContent className="p-3 pt-0 text-sm py-2">
                                                <p className="font-medium text-amber-900">{msg.content}</p>
                                                <div className="bg-white/50 p-2 rounded mt-2 text-xs border border-amber-100">
                                                    Action: <strong>{msg.permissionRequest.action}</strong>
                                                </div>
                                            </CardContent>
                                            <CardFooter className="p-2 pt-0 flex gap-2 justify-end">
                                                {msg.permissionRequest.status === 'PENDING' ? (
                                                    <>
                                                        <Button
                                                            size="sm"
                                                            variant="ghost"
                                                            className="h-7 text-red-600 hover:text-red-700 hover:bg-red-50"
                                                            onClick={() => updatePermission(task.id, msg.id, 'REJECTED')}
                                                        >
                                                            <X className="w-3 h-3 mr-1" /> Deny
                                                        </Button>
                                                        <Button
                                                            size="sm"
                                                            className="h-7 bg-green-600 hover:bg-green-700 text-white"
                                                            onClick={() => updatePermission(task.id, msg.id, 'APPROVED')}
                                                        >
                                                            <Check className="w-3 h-3 mr-1" /> Approve
                                                        </Button>
                                                    </>
                                                ) : (
                                                    <Badge variant={msg.permissionRequest.status === 'APPROVED' ? 'default' : 'destructive'}
                                                        className={cn(msg.permissionRequest.status === 'APPROVED' ? 'bg-green-600' : '')}>
                                                        {msg.permissionRequest.status}
                                                    </Badge>
                                                )}
                                            </CardFooter>
                                        </Card>
                                    ) : (
                                        <div className={cn(
                                            "p-3 rounded-lg text-sm",
                                            msg.sender === 'human'
                                                ? "bg-slate-900 text-white rounded-tr-none"
                                                : "bg-white border text-slate-800 rounded-tl-none shadow-sm"
                                        )}>
                                            {msg.content}
                                        </div>
                                    )}
                                    <span className="text-[10px] text-slate-400 mt-1 px-1">
                                        {formatDistanceToNow(new Date(msg.timestamp), { addSuffix: true })}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollArea>
            </CardContent>

            <CardFooter className="p-3 border-t bg-white">
                <form className="flex w-full items-center gap-2" onSubmit={(e) => { e.preventDefault(); handleSend(); }}>
                    <Input
                        placeholder="Type your instruction or feedback..."
                        className="flex-1"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        onKeyDown={handleKeyDown}
                    />
                    <Button type="submit" size="icon" disabled={!inputValue.trim()}>
                        <Send className="w-4 h-4" />
                    </Button>
                </form>
            </CardFooter>
        </Card>
    );
}
