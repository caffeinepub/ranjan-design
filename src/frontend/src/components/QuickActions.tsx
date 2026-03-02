import { Zap } from "lucide-react";
import { motion } from "motion/react";
import type { AppMode } from "../lib/responses";
import { quickActionLabels } from "../lib/responses";

interface Props {
  mode: AppMode;
  onAction: (text: string) => void;
  disabled?: boolean;
}

export function QuickActions({ mode, onAction, disabled }: Props) {
  const actions = quickActionLabels[mode];

  return (
    <div className="px-4 pb-2">
      <div className="flex items-center gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <Zap className="w-3 h-3" />
          <span className="hidden sm:inline">Quick actions:</span>
        </div>
        {actions.map((action, i) => (
          <motion.button
            key={action}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            onClick={() => onAction(action)}
            disabled={disabled}
            className="text-xs px-3 py-1.5 rounded-full bg-secondary border border-border text-muted-foreground hover:text-foreground hover:border-primary/40 hover:bg-secondary/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {action}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
