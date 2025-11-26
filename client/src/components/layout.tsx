import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { Search, Menu, X, User } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "خانه", href: "/" },
    { label: "بانک پرامپت", href: "/prompts" },
    { label: "آکادمی وایب", href: "/academy" },
    { label: "ابزارها", href: "/tools" },
    { label: "سیگنال AI", href: "/signals" },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground overflow-x-hidden">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary/20">
                V
              </div>
              <span className="text-xl font-bold tracking-tight">
                Vibe<span className="text-primary">Lab</span>
              </span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative group",
                  location === item.href ? "text-primary" : "text-muted-foreground"
                )}>
                  {item.label}
                  {location === item.href && (
                    <span className="absolute -bottom-5 left-0 right-0 h-0.5 bg-primary shadow-[0_0_10px_var(--color-primary)]" />
                  )}
                  <span className="absolute -bottom-5 left-0 right-0 h-0.5 bg-primary scale-x-0 transition-transform group-hover:scale-x-100" />
                </a>
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <div className="relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="جستجو..." 
                className="w-64 bg-white/5 border border-white/10 rounded-full py-1.5 pr-9 pl-4 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all"
              />
            </div>
            <Button variant="ghost" size="icon" className="hover:bg-white/5 hover:text-primary">
              <User className="w-5 h-5" />
            </Button>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20">
              شروع رایگان
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-background/95 backdrop-blur-xl border-l border-white/10">
                <div className="flex flex-col gap-6 mt-8">
                  {navItems.map((item) => (
                    <Link key={item.href} href={item.href}>
                      <a className={cn(
                        "text-lg font-medium transition-colors hover:text-primary",
                        location === item.href ? "text-primary" : "text-muted-foreground"
                      )}>
                        {item.label}
                      </a>
                    </Link>
                  ))}
                  <div className="h-px bg-white/10 my-2" />
                  <Button className="w-full bg-primary text-primary-foreground">
                    شروع رایگان
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-16 min-h-[calc(100vh-300px)]">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-background border-t border-white/10 py-12 mt-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold shadow-lg shadow-primary/20">
                  V
                </div>
                <span className="text-xl font-bold">
                  Vibe<span className="text-primary">Lab</span>
                </span>
              </div>
              <p className="text-muted-foreground max-w-md leading-relaxed">
                پلتفرم جامع آموزش هوش مصنوعی، پرامپت‌نویسی و برنامه‌نویسی مدرن.
                ما اینجا هستیم تا به شما کمک کنیم از قدرت AI برای رشد شغلی و شخصی خود استفاده کنید.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-white">دسترسی سریع</h3>
              <ul className="space-y-2">
                <li><Link href="/prompts"><a className="text-muted-foreground hover:text-primary transition-colors">بانک پرامپت</a></Link></li>
                <li><Link href="/academy"><a className="text-muted-foreground hover:text-primary transition-colors">آکادمی</a></Link></li>
                <li><Link href="/tools"><a className="text-muted-foreground hover:text-primary transition-colors">ابزارها</a></Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-white">قوانین و پشتیبانی</h3>
              <ul className="space-y-2">
                <li><Link href="/faq"><a className="text-muted-foreground hover:text-primary transition-colors">سوالات متداول</a></Link></li>
                <li><Link href="/privacy"><a className="text-muted-foreground hover:text-primary transition-colors">حریم خصوصی</a></Link></li>
                <li><Link href="/contact"><a className="text-muted-foreground hover:text-primary transition-colors">تماس با ما</a></Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-white/5 pt-8 text-center text-sm text-muted-foreground">
            <p>© ۱۴۰۴ تمامی حقوق برای VibeLab محفوظ است.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
