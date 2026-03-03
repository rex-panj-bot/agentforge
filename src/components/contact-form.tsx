"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Loader2, Send, Check } from "lucide-react";

export function ContactForm() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    industry: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // For now, just open mailto with the form data
    const subject = encodeURIComponent(`AgentForge Inquiry - ${form.industry || 'General'}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\n` +
      `Email: ${form.email}\n` +
      `Company: ${form.company}\n` +
      `Industry: ${form.industry}\n\n` +
      `Message:\n${form.message}`
    );
    
    window.location.href = `mailto:hello@agentforge.ai?subject=${subject}&body=${body}`;
    
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
          <Check className="w-8 h-8 text-green-400" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Message Ready!</h3>
        <p className="text-zinc-400">
          Your email client should open. Send the message and we'll respond within 24 hours.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1">Name *</label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full px-4 py-2 bg-zinc-900 border border-white/10 rounded-lg focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 text-white"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1">Email *</label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-4 py-2 bg-zinc-900 border border-white/10 rounded-lg focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 text-white"
            placeholder="you@company.com"
          />
        </div>
      </div>
      
      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1">Company</label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            className="w-full px-4 py-2 bg-zinc-900 border border-white/10 rounded-lg focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 text-white"
            placeholder="Your company"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-1">Industry</label>
          <select
            value={form.industry}
            onChange={(e) => setForm({ ...form, industry: e.target.value })}
            className="w-full px-4 py-2 bg-zinc-900 border border-white/10 rounded-lg focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 text-white"
          >
            <option value="">Select industry...</option>
            <option value="Real Estate">Real Estate</option>
            <option value="Law Firms">Law Firms</option>
            <option value="Healthcare">Healthcare</option>
            <option value="Accounting">Accounting / CPA</option>
            <option value="Marketing">Marketing Agency</option>
            <option value="Restaurant">Restaurant</option>
            <option value="E-commerce">E-commerce</option>
            <option value="Insurance">Insurance</option>
            <option value="Construction">Construction</option>
            <option value="Dental">Dental Practice</option>
            <option value="Veterinary">Veterinary Clinic</option>
            <option value="Fitness">Fitness / Gym</option>
            <option value="Auto">Auto Dealership</option>
            <option value="Property Management">Property Management</option>
            <option value="Recruiting">Recruiting / Staffing</option>
            <option value="Financial">Financial Advisory</option>
            <option value="Home Services">Home Services</option>
            <option value="Salon">Salon / Spa</option>
            <option value="Education">Education / Tutoring</option>
            <option value="Logistics">Logistics / Trucking</option>
            <option value="Other">Other</option>
          </select>
        </div>
      </div>
      
      <div>
        <label className="block text-sm font-medium text-zinc-300 mb-1">Message</label>
        <textarea
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-2 bg-zinc-900 border border-white/10 rounded-lg focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 text-white resize-none"
          placeholder="Tell us about your business and what you're looking to automate..."
        />
      </div>
      
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="mr-2 h-4 w-4" />
            Send Message
          </>
        )}
      </Button>
    </form>
  );
}
