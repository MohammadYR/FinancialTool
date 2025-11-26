import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { latestArticles } from "@/lib/mock-data";
import { Play, Clock, Calendar, Code2 } from "lucide-react";

export default function Academy() {
  return (
    <div className="container mx-auto px-4 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center justify-center p-3 rounded-full bg-secondary/10 text-secondary mb-4">
          <Code2 className="w-8 h-8" />
        </div>
        <h1 className="text-4xl md:text-5xl font-bold">آکادمی وایب کدینگ</h1>
        <p className="text-xl text-muted-foreground leading-relaxed">
          یادگیری برنامه‌نویسی با رویکرد جدید. تمرکز بر منطق، نه سینتکس.
          با هوش مصنوعی، سریع‌تر کد بزنید.
        </p>
      </div>

      {/* Featured Course / Content */}
      <GlassCard className="relative overflow-hidden min-h-[300px] flex items-center p-8 md:p-12 border-secondary/30">
        <div className="absolute inset-0 bg-gradient-to-r from-secondary/20 to-transparent z-0" />
        <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center w-full">
          <div className="space-y-6">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary text-secondary-foreground">
              دوره ویژه
            </span>
            <h2 className="text-3xl font-bold">مبانی وایب کدینگ: برنامه‌نویسی در عصر هوش مصنوعی</h2>
            <p className="text-muted-foreground">
              در این دوره یاد می‌گیرید که چگونه به جای تایپ کردن کد، با مدل‌های زبانی صحبت کنید و نرم‌افزار بسازید.
            </p>
            <Button size="lg" className="bg-secondary hover:bg-secondary/90 text-white">
              <Play className="w-4 h-4 ml-2" />
              شروع یادگیری
            </Button>
          </div>
          <div className="hidden md:block relative">
             <div className="absolute inset-0 bg-secondary/20 blur-3xl rounded-full" />
             <div className="relative bg-[#282a36] rounded-lg p-6 border border-white/10 font-mono text-sm shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 dir-ltr text-left">
               <div className="flex gap-1.5 mb-4">
                 <div className="w-3 h-3 rounded-full bg-[#ff5555]" />
                 <div className="w-3 h-3 rounded-full bg-[#f1fa8c]" />
                 <div className="w-3 h-3 rounded-full bg-[#50fa7b]" />
               </div>
               <p className="text-[#bd93f9]">import <span className="text-white">openai</span></p>
               <p className="text-[#bd93f9]">def <span className="text-[#50fa7b]">generate_code</span><span className="text-white">(prompt):</span></p>
               <p className="text-white pl-4">response = client.chat.completions.create(</p>
               <p className="text-white pl-8">model=<span className="text-[#f1fa8c]">"gpt-4"</span>,</p>
               <p className="text-white pl-8">messages=[{'{'}<span className="text-[#f1fa8c]">"role"</span>: <span className="text-[#f1fa8c]">"user"</span>, <span className="text-[#f1fa8c]">"content"</span>: prompt{'}'}]</p>
               <p className="text-white pl-4">)</p>
               <p className="text-[#ff79c6] pl-4">return <span className="text-white">response.choices[0].message.content</span></p>
             </div>
          </div>
        </div>
      </GlassCard>

      {/* Articles Grid */}
      <div>
        <h3 className="text-2xl font-bold mb-6">آخرین آموزش‌ها</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestArticles.map((article) => (
             <GlassCard key={article.id} variant="interactive" className="p-0 overflow-hidden group flex flex-col h-full">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {article.readTime}</span>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow">
                  {article.excerpt}
                </p>
                <Button variant="outline" className="w-full border-white/10 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
                  ادامه مطلب
                </Button>
              </div>
            </GlassCard>
          ))}
          
          {/* Extra dummy content for grid */}
           <GlassCard variant="interactive" className="p-0 overflow-hidden group flex flex-col h-full">
              <div className="h-48 bg-white/5 flex items-center justify-center relative overflow-hidden">
                 <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20" />
                 <Code2 className="w-12 h-12 text-white/20" />
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> ۱۴۰۲/۰۸/۰۱</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> ۱۰ دقیقه</span>
                </div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  آموزش کامل API نویسی با پایتون
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-3 mb-6 flex-grow">
                  در این مقاله یاد می‌گیریم چطور با استفاده از FastAPI و Pydantic یک API سریع و مدرن بسازیم.
                </p>
                <Button variant="outline" className="w-full border-white/10 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
                  ادامه مطلب
                </Button>
              </div>
            </GlassCard>
        </div>
      </div>
    </div>
  );
}
