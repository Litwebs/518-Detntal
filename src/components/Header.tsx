import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem } from "@/components/ui/dropdown-menu";

const practiceLinks = [
  { label: "About the practice", to: "/about" },
  { label: "Meet the team", to: "/meet-the-team" },
  { label: "Your patient journey", to: "/patient-journey" },
  { label: "Dental referrals", to: "/dental-referral" },
];
const mainLinks = [
  { label: "Treatments", to: "/treatments" },
  { label: "Fees", to: "/fees" },
  { label: "Contact & booking", to: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname, key } = useLocation();
  useEffect(() => { setOpen(false); }, [key]);
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);
  const current = (to: string) => pathname === to ? "page" as const : undefined;
  return (
    <header className="site-header sticky top-0 z-50 border-b border-border bg-background">
      <div className="container mx-auto grid h-20 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-4 md:h-24 md:px-8 lg:flex lg:justify-between lg:gap-4">
        <Link to="/" aria-label="518 Dental home" className="min-w-0 justify-self-start lg:shrink-0">
          <img src={`${import.meta.env.BASE_URL}518.jpg`} alt="518 Dental" className="h-12 w-auto max-w-full object-contain object-left md:h-14" />
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-8 lg:flex">
          <DropdownMenu>
            <DropdownMenuTrigger className="nav-link flex items-center gap-2" data-active={practiceLinks.some(link => link.to === pathname)}>
              Our practice <ChevronDown className="h-3 w-3" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" sideOffset={24} className="w-64 border-border bg-background p-2">
              {practiceLinks.map(link => <DropdownMenuItem key={link.to} asChild className="cursor-pointer px-4 py-3 focus:bg-muted focus:text-foreground"><Link to={link.to} aria-current={current(link.to)}>{link.label}</Link></DropdownMenuItem>)}
            </DropdownMenuContent>
          </DropdownMenu>
          {mainLinks.map(link => <Link key={link.to} to={link.to} aria-current={current(link.to)} className="nav-link">{link.label}</Link>)}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a href="tel:01706527127" aria-label="Call 518 Dental on 01706 527127" className="p-2 text-foreground hover:text-secondary"><Phone className="h-5 w-5" /></a>
          <Button asChild><Link to="/free-consultation">Free consultation</Link></Button>
        </div>
        <Button asChild className="h-12 min-h-12 px-3 text-xs sm:px-5 sm:text-sm lg:hidden">
          <Link to="/free-consultation">Free consultation</Link>
        </Button>
        <button onClick={() => setOpen(!open)} className="flex h-12 w-12 items-center justify-center justify-self-end lg:hidden" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="mobile-navigation">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && <nav id="mobile-navigation" aria-label="Mobile navigation" className="mobile-navigation border-t border-border bg-background px-6 py-5 lg:hidden">
        <div className="mb-6 border-b border-border pb-6">
          <p className="mb-2 font-serif text-2xl">Your smile starts here.</p>
          <p className="mb-4 text-sm leading-relaxed text-muted-foreground">Tell us about your smile and add up to 10 optional photos. No obligation to proceed.</p>
          <Button asChild className="w-full whitespace-normal text-center"><Link to="/free-consultation">Start your free online consultation</Link></Button>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <div><p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">Our practice</p>{practiceLinks.map(link => <Link className="mobile-nav-link" key={link.to} to={link.to} aria-current={current(link.to)}>{link.label}</Link>)}</div>
          <div>{mainLinks.map(link => <Link className="mobile-nav-link" key={link.to} to={link.to} aria-current={current(link.to)}>{link.label}</Link>)}</div>
        </div>
      </nav>}
    </header>
  );
}
