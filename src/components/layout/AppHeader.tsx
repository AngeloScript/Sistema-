'use client';

import { MobileSidebar } from './AppSidebar';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Bell } from 'lucide-react';

export function AppHeader() {
    return (
        <div className="flex items-center p-4 border-b">
            <MobileSidebar />
            <div className="flex w-full justify-end items-center gap-x-4">
                <Button variant="ghost" size="icon">
                    <Bell className="h-5 w-5 text-muted-foreground" />
                </Button>
                <div className="flex items-center gap-x-2">
                    <div className="text-sm font-medium hidden md:block">
                        Admin User
                    </div>
                    <Avatar>
                        <AvatarImage src="https://github.com/shadcn.png" />
                        <AvatarFallback>CN</AvatarFallback>
                    </Avatar>
                </div>
            </div>
        </div>
    );
}
