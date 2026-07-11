"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

export default function FormSuccessPage() {
  const router = useRouter();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <Card className="flex max-w-md flex-col items-center p-10 text-center shadow-2xl shadow-slate-200/50 rounded-3xl border border-slate-200">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200, damping: 15 }}
            className="mb-6 rounded-full bg-green-100 p-4"
          >
            <CheckCircle2 className="h-16 w-16 text-green-500" />
          </motion.div>
          
          <h1 className="mb-3 text-3xl font-extrabold text-slate-900">Thank You!</h1>
          <p className="mb-8 text-slate-500 font-medium">
            Your response has been successfully submitted. We appreciate your time!
          </p>
          
          <Button 
            className="w-full bg-[#4361ee] hover:bg-[#3a54d6] h-12 text-md font-bold"
            onClick={() => router.push("/")}
          >
            Create your own form
          </Button>
        </Card>
      </motion.div>
      <div className="mt-8 text-center">
        <p className="text-sm text-slate-400 font-medium">Powered by <span className="font-bold text-slate-500">FormFlow</span></p>
      </div>
    </div>
  );
}
