import { GlassCard } from "@/components/ui/glass-card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Sparkles, Terminal, Zap, ChevronLeft } from "lucide-react";
import { Link } from "wouter";
import { stats, featuredPrompts, latestArticles } from "@/lib/mock-data";
import { motion } from "framer-motion";
import heroBg from "@assets/generated_images/dark_gradient_mesh_background_with_cyan_and_purple_neon_lights.png";

export default function Home() {
  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Hero Background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/20 via-background/60 to-background" />
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              <span className="text-sm font-medium text-primary-foreground/80">پلتفرم جامع هوش مصنوعی فارسی</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight tracking-tight">
              از <span className="text-gradient">پرامپت‌نویسی</span> تا <br />
              <span className="text-gradient">وایب کدینگ</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
              همه‌چیز در یک جا: یادگیری، ابزارها و جامعه‌ای برای ارتقای مهارت‌های شما در دنیای هوش مصنوعی.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/prompts">
                <Button size="lg" className="w-full sm:w-auto text-lg h-12 px-8 bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_-5px_var(--color-primary)]">
                  <Sparkles className="ml-2 w-5 h-5" />
                  کاوش پرامپت‌ها
                </Button>
              </Link>
              <Link href="/academy">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg h-12 px-8 bg-white/5 hover:bg-white/10 border-white/10">
                  <Terminal className="ml-2 w-5 h-5" />
                  آکادمی وایب
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <GlassCard key={index} className="flex items-center justify-between p-8 bg-white/5 border-white/5">
              <div>
                <p className="text-4xl font-bold text-white mb-2">{stat.value}</p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
              <div className="p-4 rounded-full bg-primary/10 text-primary">
                <stat.icon className="w-8 h-8" />
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* Featured Prompts */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Zap className="text-accent w-8 h-8" />
            <span className="bg-clip-text text-transparent bg-gradient-to-l from-white to-white/60">
              پرامپت‌های برتر هفته
            </span>
          </h2>
          <Link href="/prompts">
            <Button variant="link" className="text-muted-foreground hover:text-primary">
              مشاهده همه <ChevronLeft className="w-4 h-4 mr-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredPrompts.map((prompt) => (
            <Link key={prompt.id} href={`/prompt/${prompt.id}`}>
              <div className="block h-full">
                <GlassCard variant="interactive" className="h-full flex flex-col">
                  <div className="flex items-start justify-between mb-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                      {prompt.category}
                    </span>
                    <span className="text-xs text-muted-foreground border border-white/10 px-2 py-1 rounded-md">
                      {prompt.model}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold mb-3 line-clamp-2">{prompt.title}</h3>
                  <p className="text-muted-foreground text-sm mb-6 line-clamp-3 flex-grow">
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
                    <span className="text-xs px-2 py-1 rounded bg-white/5 text-white/60">
                      {prompt.difficulty}
                    </span>
                  </div>
                </GlassCard>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest Articles */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-3xl font-bold">آخرین مقالات</h2>
          <Link href="/academy">
            <Button variant="link" className="text-muted-foreground hover:text-primary">
              ورود به آکادمی <ChevronLeft className="w-4 h-4 mr-1" />
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestArticles.map((article) => (
            <GlassCard key={article.id} variant="interactive" className="p-0 overflow-hidden group">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
                <div className="absolute bottom-4 right-4">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-secondary/80 backdrop-blur-md text-white border border-white/20">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.readTime} مطالعه</span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  {article.title}
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {article.excerpt}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 pb-20">
        <GlassCard className="relative overflow-hidden p-12 text-center border-primary/20">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-purple-500/10 to-accent/10 animate-pulse" />
          <div className="relative z-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              آماده شروع مسیر حرفه‌ای خود هستید؟
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              به جمع ۲۰۰۰+ متخصص هوش مصنوعی بپیوندید و مهارت‌های خود را ارتقا دهید.
            </p>
            <Button size="lg" className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white shadow-lg shadow-primary/25 h-14 px-10 text-lg">
              عضویت رایگان
            </Button>
          </div>
        </GlassCard>
      </section>
    </div>
  );
}
