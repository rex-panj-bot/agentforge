"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig, Industry } from "@/config/site";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckoutButton } from "@/components/checkout-button";
import { ContactForm } from "@/components/contact-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Building2, Scale, Stethoscope, Calculator, Megaphone,
  UtensilsCrossed, ShoppingCart, Shield, HardHat, Sparkles,
  PawPrint, Dumbbell, Car, Home as HomeIcon, Users, TrendingUp, Wrench,
  Scissors, GraduationCap, Truck, ChevronRight, Bot,
  Zap, Lock, Clock, ArrowRight, Check, Menu, X
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Building2, Scale, Stethoscope, Calculator, Megaphone,
  UtensilsCrossed, ShoppingCart, Shield, HardHat, Sparkles,
  PawPrint, Dumbbell, Car, Home: HomeIcon, Users, TrendingUp, Wrench,
  Scissors, GraduationCap, Truck,
};

export default function Home() {
  const [selectedIndustry, setSelectedIndustry] = useState<Industry | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white overflow-x-hidden">
      {/* Grain overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.015]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")` }} />
      
      {/* Nav */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0a0a0a]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">AgentForge</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#industries" className="text-sm text-zinc-400 hover:text-white transition-colors">Industries</a>
            <a href="#pricing" className="text-sm text-zinc-400 hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="text-sm text-zinc-400 hover:text-white transition-colors">FAQ</a>
            <Button size="sm" className="bg-orange-500 hover:bg-orange-600 text-white">
              Get Started
            </Button>
          </div>
          
          <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
        
        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-white/5"
            >
              <div className="px-6 py-4 flex flex-col gap-4">
                <a href="#industries" className="text-zinc-400 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Industries</a>
                <a href="#pricing" className="text-zinc-400 hover:text-white" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
                <a href="#faq" className="text-zinc-400 hover:text-white" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
                <Button className="bg-orange-500 hover:bg-orange-600 w-full">Get Started</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-[128px] -translate-y-1/2" />
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-amber-500/10 rounded-full blur-[100px]" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <Badge className="mb-6 bg-orange-500/10 text-orange-400 border-orange-500/20 hover:bg-orange-500/20">
              {siteConfig.hero.badge}
            </Badge>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.9] mb-6">
              <span className="bg-gradient-to-r from-white via-white to-zinc-400 bg-clip-text text-transparent">
                {siteConfig.hero.title.split('\n')[0]}
              </span>
              <br />
              <span className="bg-gradient-to-r from-orange-400 to-amber-500 bg-clip-text text-transparent">
                {siteConfig.hero.title.split('\n')[1]}
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-8 leading-relaxed">
              {siteConfig.hero.subtitle}
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-6 text-lg group">
                {siteConfig.hero.cta.text}
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="border-zinc-700 hover:bg-zinc-800 px-8 py-6 text-lg">
                {siteConfig.hero.secondaryCta.text}
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
              {siteConfig.hero.stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="text-3xl md:text-4xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-zinc-500">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Lock, title: "100% Private", desc: "Runs on YOUR hardware. Your data never leaves your servers." },
              { icon: Zap, title: "Always On", desc: "AI agents work 24/7. No breaks, no vacations, no sick days." },
              { icon: Clock, title: "Fast Deploy", desc: "Full agent team operational in 5-10 business days." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-gradient-to-b from-orange-500/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="relative p-8 rounded-2xl border border-white/5 bg-zinc-900/50">
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-4">
                    <item.icon className="w-6 h-6 text-orange-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-zinc-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section id="industries" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-zinc-800 text-zinc-300 border-zinc-700">20+ Industries</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Built for <span className="text-orange-400">Your Industry</span>
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Click any industry to see the custom agent team we'll build for you.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {siteConfig.industries.map((industry, i) => {
              const Icon = iconMap[industry.icon] || Building2;
              return (
                <motion.button
                  key={industry.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  onClick={() => setSelectedIndustry(industry)}
                  className={`group relative p-4 rounded-xl border transition-all text-left ${
                    selectedIndustry?.id === industry.id
                      ? 'border-orange-500 bg-orange-500/10'
                      : 'border-white/5 bg-zinc-900/50 hover:border-orange-500/50 hover:bg-zinc-800/50'
                  }`}
                >
                  <Icon className={`w-6 h-6 mb-2 ${
                    selectedIndustry?.id === industry.id ? 'text-orange-400' : 'text-zinc-400 group-hover:text-orange-400'
                  } transition-colors`} />
                  <div className="font-medium text-sm">{industry.name}</div>
                </motion.button>
              );
            })}
          </div>
          
          {/* Selected Industry Detail */}
          <AnimatePresence mode="wait">
            {selectedIndustry && (
              <motion.div
                key={selectedIndustry.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="mt-12 p-8 rounded-2xl border border-orange-500/20 bg-gradient-to-b from-orange-500/5 to-transparent"
              >
                <div className="flex items-start justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold mb-2">{selectedIndustry.name} Agent Team</h3>
                    <p className="text-zinc-400">{selectedIndustry.description}</p>
                  </div>
                  <button
                    onClick={() => setSelectedIndustry(null)}
                    className="p-2 rounded-lg hover:bg-zinc-800 transition-colors"
                  >
                    <X className="w-5 h-5 text-zinc-400" />
                  </button>
                </div>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedIndustry.agents.map((agent, i) => (
                    <motion.div
                      key={agent.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.05 }}
                      className="flex items-start gap-3 p-4 rounded-xl bg-zinc-900/50 border border-white/5"
                    >
                      <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                        <Bot className="w-4 h-4 text-orange-400" />
                      </div>
                      <div>
                        <div className="font-medium text-sm">{agent.name}</div>
                        <div className="text-xs text-zinc-500">{agent.desc}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <div className="mt-6 flex justify-center">
                  <Button className="bg-orange-500 hover:bg-orange-600">
                    Get This Agent Team
                    <ChevronRight className="ml-2 w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-zinc-800 text-zinc-300 border-zinc-700">Simple Pricing</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              One-Time Setup. <span className="text-orange-400">No Subscriptions.</span>
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Pay once for setup. Your ongoing costs are just API usage ($20-100/mo typical).
            </p>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {siteConfig.pricing.map((tier, i) => (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`relative rounded-2xl border p-8 ${
                  tier.popular
                    ? 'border-orange-500 bg-gradient-to-b from-orange-500/10 to-transparent'
                    : 'border-white/5 bg-zinc-900/50'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="bg-orange-500 text-white border-0">Most Popular</Badge>
                  </div>
                )}
                
                <div className="mb-6">
                  <h3 className="text-xl font-semibold mb-2">{tier.name}</h3>
                  <div className="flex items-baseline gap-1">
                    {tier.priceLabel && <span className="text-sm text-zinc-400">{tier.priceLabel}</span>}
                    <span className="text-4xl font-bold">${tier.price.toLocaleString()}</span>
                  </div>
                  <p className="text-sm text-zinc-400 mt-2">{tier.description}</p>
                </div>
                
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-zinc-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <CheckoutButton 
                  tier={tier.name.toLowerCase() as "starter" | "professional" | "enterprise"}
                  className={`w-full ${
                    tier.popular
                      ? 'bg-orange-500 hover:bg-orange-600 text-white'
                      : 'bg-zinc-800 hover:bg-zinc-700'
                  }`}
                >
                  {tier.name === "Enterprise" ? "Contact Us" : `Buy ${tier.name}`}
                </CheckoutButton>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-zinc-800 text-zinc-300 border-zinc-700">FAQ</Badge>
            <h2 className="text-4xl font-bold">Common Questions</h2>
          </motion.div>
          
          <Accordion type="single" collapsible className="space-y-4">
            {siteConfig.faq.map((item, i) => (
              <AccordionItem
                key={i}
                value={`item-${i}`}
                className="border border-white/5 rounded-xl px-6 bg-zinc-900/50 data-[state=open]:border-orange-500/20"
              >
                <AccordionTrigger className="text-left hover:no-underline py-4">
                  <span className="font-medium">{item.q}</span>
                </AccordionTrigger>
                <AccordionContent className="text-zinc-400 pb-4">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-orange-600 to-amber-600" />
            <div className="absolute inset-0 bg-[url('data:image/svg+xml,...')] opacity-10" />
            
            <div className="relative p-12 md:p-16 text-center">
              <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
                Ready to Build Your AI Team?
              </h2>
              <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
                Get a custom agent team deployed for your business in under two weeks. 
                No subscriptions. No data sharing. Just results.
              </p>
              <Button size="lg" className="bg-white text-orange-600 hover:bg-zinc-100 px-8 py-6 text-lg font-semibold">
                Start Your Build
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 px-6 border-t border-white/5">
        <div className="max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <Badge className="mb-4 bg-zinc-800 text-zinc-300 border-zinc-700">Get in Touch</Badge>
            <h2 className="text-4xl font-bold mb-4">Let's Build Your AI Team</h2>
            <p className="text-zinc-400">
              Have questions? Need a custom solution? We'll respond within 24 hours.
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="p-8 rounded-2xl border border-white/5 bg-zinc-900/50"
          >
            <ContactForm />
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold">AgentForge</span>
            </div>
            
            <div className="flex items-center gap-6 text-sm text-zinc-400">
              {siteConfig.footer.links.map((link) => (
                <a key={link.text} href={link.href} className="hover:text-white transition-colors">
                  {link.text}
                </a>
              ))}
            </div>
            
            <div className="text-sm text-zinc-500">
              © {new Date().getFullYear()} AgentForge. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
