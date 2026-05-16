"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PaymentStatusModalProps {
  status: 'success' | 'failed' | 'processing' | null;
  onClose: () => void;
}

export function PaymentStatusModal({ status, onClose }: PaymentStatusModalProps) {
  if (!status) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-gray-900 border border-white/10 p-8 rounded-3xl max-w-sm w-full text-center shadow-2xl"
        >
          {status === 'processing' && (
            <div className="flex flex-col items-center">
              <Loader2 className="w-16 h-16 text-yellow-500 animate-spin mb-6" />
              <h2 className="text-2xl font-bold text-white mb-2">Processing...</h2>
              <p className="text-gray-400">Please wait while we secure your payment.</p>
            </div>
          )}

          {status === 'success' && (
            <div className="flex flex-col items-center">
              <CheckCircle2 className="w-16 h-16 text-green-500 mb-6" />
              <h2 className="text-2xl font-bold text-white mb-2">Payment Success!</h2>
              <p className="text-gray-400 mb-8">Your premium course access has been activated. Happy learning!</p>
              <Button onClick={onClose} className="w-full bg-green-600 hover:bg-green-500 text-white">
                Go to Courses
              </Button>
            </div>
          )}

          {status === 'failed' && (
            <div className="flex flex-col items-center">
              <XCircle className="w-16 h-16 text-red-500 mb-6" />
              <h2 className="text-2xl font-bold text-white mb-2">Payment Failed</h2>
              <p className="text-gray-400 mb-8">Something went wrong with the transaction. Please try again.</p>
              <Button onClick={onClose} className="w-full bg-red-600 hover:bg-red-500 text-white">
                Try Again
              </Button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
