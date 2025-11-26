import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Search, 
  Filter, 
  LayoutGrid, 
  List, 
  Zap, 
  Terminal, 
  Share2, 
  Bookmark 
} from "lucide-react";
import { featuredPrompts, categories } from "@/lib/mock-data";
import { useState } from "react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export default function PromptLibrary() {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  return (
    <div className="container mx-auto px-4 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2">بانک پرامپت</h1>
          <p className="text-muted-foreground">
            مجموعه‌ای از بهترین دستورات هوش مصنوعی برای ابزارهای مختلف
          </p>
        </div>
        
        <div className="flex items-center gap-2 bg-white/5 p-1 rounded-lg border border-white/10">
          <Button 
            variant="ghost" 
            size="sm" 
            className={cn("h-8 w-8 p-0", viewMode === "grid" && "bg-white/10 text-white")}
            onClick={() => setViewMode("grid")}
          >
            <LayoutGrid className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="sm" 
            className={cn("h-8 w-8 p-0", viewMode === "list" && "bg-white/10 text-white")}
            onClick={() => setViewMode("list")}
          >
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Search & Filter Bar */}
      <GlassCard className="p-4 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-grow w-full md:w-auto">
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input 
            placeholder="جستجو در میان ۱۰۰۰+ پرامپت..." 
            className="pl-4 pr-10 h-12 bg-white/5 border-white/10 focus:border-primary/50 text-base"
          />
        </div>
        <Button variant="outline" className="h-12 px-6 border-white/10 hover:bg-white/5 w-full md:w-auto">
          <Filter className="ml-2 w-4 h-4" />
          فیلتر پیشرفته
        </Button>
      </GlassCard>

      {/* Categories */}
      <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
        <Button 
          variant={activeCategory === "all" ? "default" : "outline"}
          className={cn(
            "rounded-full px-6 whitespace-nowrap",
            activeCategory !== "all" && "bg-transparent border-white/10 hover:bg-white/5"
          )}
          onClick={() => setActiveCategory("all")}
        >
          همه
        </Button>
        {categories.map((cat) => (
          <Button
            key={cat.id}
            variant={activeCategory === cat.id ? "default" : "outline"}
            className={cn(
              "rounded-full px-6 whitespace-nowrap border-white/10",
              activeCategory !== cat.id && "bg-transparent hover:bg-white/5"
            )}
            onClick={() => setActiveCategory(cat.id)}
          >
            {cat.name} <span className="mr-2 text-xs opacity-60 font-normal">({cat.count})</span>
          </Button>
        ))}
      </div>

      {/* Results Grid */}
      <div className={cn(
        "grid gap-6",
        viewMode === "grid" ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"
      )}>
        {featuredPrompts.map((prompt) => (
          <Link key={prompt.id} href={`/prompt/${prompt.id}`}>
            <div className="block h-full group">
              <GlassCard variant="interactive" className="h-full flex flex-col relative overflow-hidden">
                {/* Hover Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                        {prompt.category}
                      </span>
                    </div>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" className="h-8 w-8 hover:text-primary hover:bg-primary/10 rounded-full">
                        <Bookmark className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{prompt.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                    {prompt.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {prompt.tags.map(tag => (
                      <span key={tag} className="text-xs text-muted-foreground bg-white/5 px-2 py-1 rounded border border-white/5">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Zap className="w-4 h-4" /> {prompt.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <Terminal className="w-4 h-4" /> {prompt.views}
                      </span>
                    </div>
                    <span className="text-xs px-2 py-1 rounded bg-secondary/10 text-secondary border border-secondary/20">
                      {prompt.model}
                    </span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </Link>
        ))}
        
        {/* Duplicate prompts to fill grid for demo */}
        {[...featuredPrompts, ...featuredPrompts].map((prompt, i) => (
          <Link key={`${prompt.id}-${i}`} href={`/prompt/${prompt.id}`}>
            <div className="block h-full group">
              <GlassCard variant="interactive" className="h-full flex flex-col relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                        {prompt.category}
                      </span>
                    </div>
                    <div className="flex gap-1">
                      <Button size="icon" variant="ghost" className="h-8 w-8 hover:text-primary hover:bg-primary/10 rounded-full">
                        <Bookmark className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{prompt.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-3">
                    {prompt.description}
                  </p>

                   <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Zap className="w-4 h-4" /> {prompt.likes}
                      </span>
                      <span className="flex items-center gap-1">
                        <Terminal className="w-4 h-4" /> {prompt.views}
                      </span>
                    </div>
                    <span className="text-xs px-2 py-1 rounded bg-secondary/10 text-secondary border border-secondary/20">
                      {prompt.model}
                    </span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
