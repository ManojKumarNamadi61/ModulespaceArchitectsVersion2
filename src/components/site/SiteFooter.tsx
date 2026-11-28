import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";
import { Button } from "@/components/ui/button";
import { Field } from "./Field";
import footerImage from "@/assets/Assets/Footer.webp";
import completeLogo from "@/assets/Logo.webp";

const links = [
	{ to: "/", label: "Home" },
	{ to: "/about", label: "About Us" },
	{ to: "/works", label: "Projects" },
	{ to: "/contact", label: "Contact" },
] as const;

export function SiteFooter() {
	const c = company.contact;
	return (
		<footer className="page-gutter relative mt-28 pb-6.25 md:mt-36">
			<div className="relative overflow-hidden rounded-2xl text-on-image">
				<img
					src={footerImage}
					alt=""
					aria-hidden
					className="absolute inset-0 size-full object-cover"
					loading="lazy"
				/>
				<div className="deep-fade absolute inset-0" />
				<div className="relative p-6 md:p-10 lg:p-14">
					<div className="grid gap-10 lg:grid-cols-12 lg:items-end">
						<div className="lg:col-span-8">
							<p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-on-image/75">
								Start a conversation
							</p>
							<h2 className="display mt-6 max-w-4xl text-4xl text-on-image sm:text-5xl md:text-7xl lg:text-8xl">
								Let’s create something exceptional.
							</h2>
							<p className="mt-6 max-w-lg text-base leading-relaxed text-on-image/80">
								Tell us what you want to make. We’ll start by listening.
							</p>
						</div>
						<div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
							<Button asChild variant="sand" size="xl">
								<Link to="/contact">
									Start a Project <ArrowUpRight />
								</Link>
							</Button>
							<Button
								asChild
								variant="glass"
								size="xl"
								className="text-on-image"
							>
								<Link to="/contact">Contact Us</Link>
							</Button>
						</div>
					</div>

					<div className="mt-16 grid gap-10 border-t border-on-image/10 pt-10 md:grid-cols-3 md:gap-8 lg:mt-24">
						<div>
							<img
								src={completeLogo}
								alt="Module Space Architects"
								width={320}
								height={80}
								loading="lazy"
								decoding="async"
								className="h-15 w-auto max-w-full object-contain object-left"
							/>
							<p className="mt-5 max-w-xs text-sm leading-relaxed text-on-image/70">
								Architecture, interiors and planning from Hyderabad since{" "}
								{company.established}.
							</p>
						</div>
						<nav aria-label="Footer">
							<p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-on-image/60">
								Navigate
							</p>
							<ul className="mt-5 space-y-3">
								{links.map((link) => (
									<li key={link.to}>
										<Link
											to={link.to}
											className="inline-flex items-center gap-2 text-sm text-on-image/85 transition-colors hover:text-on-image"
										>
											{link.label}
											<ArrowUpRight className="size-3.5" />
										</Link>
									</li>
								))}
							</ul>
						</nav>
						<div>
							<p className="font-mono text-[0.6875rem] uppercase tracking-[0.22em] text-on-image/60">
								Studio contact
							</p>
							<dl className="mt-5 space-y-3 text-sm text-on-image/85">
								{(
									[
										["Email", c.email],
										["Phone", c.phone],
										["Office", c.address],
										["Hours", c.hours],
									] as const
								).map(([label, value]) => (
									<div
										key={label}
										className="grid grid-cols-[4rem_1fr] gap-3"
									>
										<dt className="text-on-image/55">{label}</dt>
										<dd>
											<Field onImage>{value}</Field>
										</dd>
									</div>
								))}
							</dl>
							<div className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-on-image/65">
								{c.social.map((social) => (
									<span key={social.label}>
										{social.label} ·{" "}
										<Field onImage>{social.handle}</Field>
									</span>
								))}
							</div>
						</div>
					</div>

					<div className="mt-12 flex flex-col justify-between gap-3 border-t border-on-image/10 pt-6 text-xs text-on-image/65 md:flex-row">
						<span>
							© {new Date().getFullYear()} {company.name}. All rights reserved.
						</span>
						<span className="font-mono tracking-wider">
							EST. {company.established} · HYDERABAD · INDIA
						</span>
					</div>
				</div>
			</div>
		</footer>
	);
}
