import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import logoSymbol from "@/assets/Logo.webp";

const nav = [
	{ to: "/", label: "Home" },
	{ to: "/works", label: "Projects" },
	{ to: "/about", label: "About Us" },
	{ to: "/contact", label: "Contact" },
] as const;

export function Wordmark({
	tone = "default",
	compact = false,
}: {
	tone?: "default" | "light";
	compact?: boolean;
}) {
	void tone;
	void compact;
	return (
		<Link
			to="/"
			className="group flex min-w-0 items-center"
			aria-label="Module Space Architects — home"
		>
			<img
				src={logoSymbol}
				alt="Module Space Architects"
				width={320}
				height={60}
				loading="eager"
				fetchPriority="high"
				decoding="async"
				className="h-8 w-auto max-w-52.5 shrink-0 object-contain object-left sm:h-9 md:h-10"
			/>
		</Link>
	);
}

export function SiteHeader() {
	const [open, setOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);
	const pathname = useLocation({ select: (location) => location.pathname });
	const onHome = pathname === "/";

	useEffect(() => {
		setOpen(false);
	}, [pathname]);
	useEffect(() => {
		if (!open) return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key === "Escape") setOpen(false);
		};
		document.addEventListener("keydown", onKeyDown);
		return () => document.removeEventListener("keydown", onKeyDown);
	}, [open]);

	useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 40);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	const pill = scrolled || open;
	const overImage = onHome && !pill;

	return (
		<header
			className={cn(
				"page-gutter fixed inset-x-0 top-0 z-50 transition-all duration-500",
				overImage ? "pt-6" : "pt-4"
			)}
		>
			{/* At the top of the page there is no bar. On scroll, logo, links and CTA gather into one glass pill. */}
			<div
				className={cn(
					"mx-auto grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 lg:flex lg:justify-between lg:gap-4 rounded-full border transition-all duration-500 ease-out",
					pill
						? "glass-strong max-w-215 py-1.5 pl-4 pr-1.5 md:pl-5"
						: "max-w-[110rem] border-transparent bg-transparent py-2 pl-0 pr-0 shadow-none"
				)}
			>
				<Wordmark compact={pill} tone={overImage ? "light" : "default"} />
				<nav
					className="hidden items-center gap-0.5 lg:flex"
					aria-label="Primary"
				>
					{nav.map((item) => (
						<Link
							key={item.to}
							to={item.to}
							activeOptions={{ exact: item.to === "/" }}
							className={cn(
								"rounded-full px-4 py-2 text-sm tracking-[-0.5px] transition-colors",
								overImage
									? "text-on-image/85 hover:text-on-image data-[status=active]:bg-on-image/15 data-[status=active]:text-on-image"
									: "text-foreground/70 hover:text-foreground data-[status=active]:bg-primary/12 data-[status=active]:text-foreground"
							)}
						>
							{item.label}
						</Link>
					))}
				</nav>
				<div className="hidden shrink-0 lg:block">
					<Button asChild variant="sand" size="sm" className="h-10 px-5">
						<Link to="/contact">
							Start a project <ArrowUpRight />
						</Link>
					</Button>
				</div>
				<Button
					type="button"
					variant="ghost"
					size="icon"
					className={cn(
						"size-10 rounded-full lg:hidden",
						overImage ? "text-on-image" : "text-foreground"
					)}
					onClick={() => setOpen((v) => !v)}
					aria-label={open ? "Close menu" : "Open menu"}
					aria-expanded={open}
					aria-controls="mobile-navigation"
				>
					{open ? <X className="size-5" /> : <Menu className="size-5" />}
				</Button>
			</div>
			{open && (
				<div
					id="mobile-navigation"
					className="glass-strong mx-auto mt-2 max-w-215 rounded-3xl p-3 lg:hidden animate-rise"
				>
					{nav.map((item) => (
						<Link
							key={item.to}
							to={item.to}
							onClick={() => setOpen(false)}
							activeOptions={{ exact: item.to === "/" }}
							className="block rounded-2xl px-4 py-3 text-base text-foreground/70 data-[status=active]:bg-primary/12 data-[status=active]:text-foreground"
						>
							{item.label}
						</Link>
					))}
					<Button asChild variant="sand" className="mt-2 h-11 w-full">
						<Link to="/contact" onClick={() => setOpen(false)}>
							Start a project
						</Link>
					</Button>
				</div>
			)}
		</header>
	);
}
