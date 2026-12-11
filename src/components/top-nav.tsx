import { Bell, Search, ChevronDown, Plug, Sparkles } from "lucide-react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export function TopNav() {
  return (
    <header className="sticky top-0 z-30 h-14 border-b border-border glass flex items-center gap-3 px-4">
      <SidebarTrigger className="-ml-1" />
      <div className="hidden md:flex items-center gap-2 pr-3 border-r border-border">
        <button className="flex items-center gap-1.5 text-sm font-medium hover:bg-accent rounded-md px-2 py-1 transition-colors">
          <div className="size-5 rounded gradient-primary flex items-center justify-center">
            <span className="text-[10px] font-bold text-white">M</span>
          </div>
          Mercy Health System
          <ChevronDown className="size-3.5 text-muted-foreground" />
        </button>
      </div>

      <div className="relative flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input
          placeholder="Search patients, appointments, workflows…"
          className="pl-9 h-9 bg-muted/50 border-transparent focus-visible:bg-card focus-visible:border-border"
        />
        <kbd className="hidden md:inline-flex absolute right-2 top-1/2 -translate-y-1/2 items-center gap-1 rounded border border-border bg-card px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
          ⌘K
        </kbd>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <Badge variant="outline" className="hidden lg:inline-flex gap-1.5 border-success/30 bg-success-soft text-success font-medium">
          <span className="size-1.5 rounded-full bg-success animate-pulse-dot" />
          Agent Active
        </Badge>
        <Button variant="ghost" size="sm" className="hidden lg:inline-flex gap-1.5 text-xs font-medium">
          <Plug className="size-3.5 text-success" />
          7/7 APIs
        </Button>
        <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
          <Sparkles className="size-3.5 text-primary" />
          <span className="hidden sm:inline">Ask Agent</span>
        </Button>
        <Button variant="ghost" size="icon" className="relative size-9">
          <Bell className="size-4" />
          <span className="absolute top-1.5 right-1.5 size-1.5 rounded-full bg-destructive" />
        </Button>
        <Avatar className="size-8 border border-border">
          <AvatarFallback className="bg-primary-soft text-primary text-xs font-semibold">DR</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
}
