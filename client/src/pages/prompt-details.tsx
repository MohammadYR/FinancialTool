import { useParams, useLocation } from "wouter";
import { featuredPrompts } from "@/lib/mock-data";
import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Copy, 
  Check, 
  Share2, 
  Bookmark, 
  Zap, 
  Terminal,
  Info
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function PromptDetails() {
  const { id } = useParams();
  const [location, setLocation] = useLocation();
  const [copied, setCopied] = useState(false);
  
  // In a real app, fetch by ID. Here we just find in mock data.
  const prompt = featuredPrompts.find(p => p.id === Number(id));

  if (!prompt) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">پرامپت یافت نشد</h1>
        <Button onClick={() => setLocation("/prompts")}>بازگشت به لیست</Button>
      </div>
    );
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-5xl">
      {/* Breadcrumb / Back */}
      <Button 
        variant="ghost" 
        className="mb-8 pl-0 hover:pl-2 transition-all text-muted-foreground hover:text-primary"
        onClick={() => setLocation("/prompts")}
      >
        <ArrowRight className="ml-2 w-4 h-4" />
        بازگشت به بانک پرامپت
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content - Left (RTL: Right) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Header */}
          <div>
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                {prompt.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary/10 text-secondary border border-secondary/20">
                {prompt.model}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 text-muted-foreground border border-white/10">
                {prompt.difficulty}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              {prompt.title}
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {prompt.description}
            </p>
          </div>

          {/* Prompt Box */}
          <GlassCard className="border-primary/20 bg-primary/5 relative overflow-hidden group">
            <div className="absolute top-4 left-4">
              <Button 
                size="sm" 
                className={cn(
                  "transition-all",
                  copied ? "bg-green-500 hover:bg-green-600 text-white" : "bg-primary hover:bg-primary/90"
                )}
                onClick={handleCopy}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 ml-2" /> کپی شد
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 ml-2" /> کپی پرامپت
                  </>
                )}
              </Button>
            </div>
            <div className="p-6 pt-14 font-mono text-sm md:text-base leading-loose text-foreground/90 whitespace-pre-wrap dir-ltr text-left">
              {prompt.content}
            </div>
          </GlassCard>

          {/* Why it Works */}
          <GlassCard className="space-y-4">
            <h3 className="text-xl font-bold flex items-center gap-2">
              <Info className="text-accent w-5 h-5" />
              چرا این پرامپت کار می‌کند؟
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {prompt.whyItWorks}
            </p>
          </GlassCard>

        </div>

        {/* Sidebar - Right (RTL: Left) */}
        <div className="space-y-6">
          {/* Actions Card */}
          <GlassCard className="space-y-4">
            <Button className="w-full justify-start" variant="outline">
              <Bookmark className="ml-2 w-4 h-4" />
              افزودن به لیست علاقه‌مندی‌ها
            </Button>
            <Button className="w-full justify-start" variant="outline">
              <Share2 className="ml-2 w-4 h-4" />
              اشتراک‌گذاری
            </Button>
          </GlassCard>

          {/* Stats Card */}
          <GlassCard>
            <h4 className="font-bold mb-4 text-sm text-muted-foreground uppercase tracking-wider">آمار</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center p-3 rounded-lg bg-white/5">
                <Zap className="w-5 h-5 mx-auto mb-2 text-accent" />
                <span className="block text-xl font-bold">{prompt.likes}</span>
                <span className="text-xs text-muted-foreground">لایک</span>
              </div>
              <div className="text-center p-3 rounded-lg bg-white/5">
                <Terminal className="w-5 h-5 mx-auto mb-2 text-primary" />
                <span className="block text-xl font-bold">{prompt.views}</span>
                <span className="text-xs text-muted-foreground">بازدید</span>
              </div>
            </div>
          </GlassCard>

          {/* Tags */}
          <GlassCard>
             <h4 className="font-bold mb-4 text-sm text-muted-foreground uppercase tracking-wider">برچسب‌ها</h4>
             <div className="flex flex-wrap gap-2">
               {prompt.tags.map(tag => (
                 <span key={tag} className="text-xs text-muted-foreground bg-white/5 px-3 py-1.5 rounded-md border border-white/5 hover:bg-white/10 transition-colors cursor-pointer">
                   #{tag}
                 </span>
               ))}
             </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
