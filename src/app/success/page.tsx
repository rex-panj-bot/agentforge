"use client";

import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Bot } from "lucide-react";
import Link from "next/link";

export default function SuccessPage() {
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-lg text-center"
      >
        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-400" />
        </div>
        
        <h1 className="text-4xl font-bold mb-4">Payment Successful!</h1>
        
        <p className="text-zinc-400 mb-8">
          Thank you for choosing AgentForge. We've received your payment and will be in touch within 24 hours to begin your AI agent team setup.
        </p>

        <div className="bg-zinc-900/50 border border-white/5 rounded-xl p-6 mb-8 text-left">
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Bot className="w-5 h-5 text-orange-400" />
            What Happens Next
          </h3>
          <ul className="space-y-3 text-sm text-zinc-400">
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">1</span>
              <span>You'll receive a confirmation email with your receipt</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">2</span>
              <span>We'll schedule a 30-min discovery call to understand your workflows</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-orange-500/20 text-orange-400 flex items-center justify-center flex-shrink-0 text-xs font-bold">3</span>
              <span>Your custom agent team will be deployed within 5-10 business days</span>
            </li>
          </ul>
        </div>

        {sessionId && (
          <p className="text-xs text-zinc-500 mb-6">
            Reference: {sessionId.slice(0, 20)}...
          </p>
        )}

        <Link href="/">
          <Button className="bg-orange-500 hover:bg-orange-600">
            Back to Home
            <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </Link>
      </motion.div>
    </div>
  );
}
