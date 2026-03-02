import {
  Box,
  Building2,
  Calculator,
  CheckCircle2,
  Grid3X3,
  HelpCircle,
  Image,
  Menu,
  Ruler,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import type { AppMode } from "../lib/responses";
import { modeNames } from "../lib/responses";

const modes: Array<{
  id: AppMode;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
}> = [
  {
    id: "building-planning",
    icon: Building2,
    description: "Room & floor planning",
  },
  {
    id: "structural-concept",
    icon: Ruler,
    description: "Column, beam, slab sizing",
  },
  {
    id: "autocad-assistant",
    icon: Grid3X3,
    description: "Drawing commands & scripts",
  },
  { id: "revit-bim", icon: Box, description: "BIM modeling workflow" },
  {
    id: "cost-estimation",
    icon: Calculator,
    description: "Quantities & Chennai rates",
  },
  {
    id: "image-analysis",
    icon: Image,
    description: "Floor plan & site analysis",
  },
  {
    id: "general-qa",
    icon: HelpCircle,
    description: "Civil engineering topics",
  },
  {
    id: "mistake-correction",
    icon: CheckCircle2,
    description: "Fix calculation errors",
  },
];

interface Props {
  activeMode: AppMode;
  onModeChange: (mode: AppMode) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export function Sidebar({ activeMode, onModeChange, isOpen, onToggle }: Props) {
  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={onToggle}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            exit={{ x: -280 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 z-50 lg:relative lg:z-auto lg:translate-x-0 w-72 flex-shrink-0"
          >
            <SidebarContent
              activeMode={activeMode}
              onModeChange={(mode) => {
                onModeChange(mode);
                if (window.innerWidth < 1024) onToggle();
              }}
              onClose={onToggle}
              showClose={true}
            />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop always-visible sidebar */}
      <aside className="hidden lg:block w-72 flex-shrink-0">
        <SidebarContent
          activeMode={activeMode}
          onModeChange={onModeChange}
          onClose={onToggle}
          showClose={false}
        />
      </aside>

      {/* Mobile toggle button */}
      <button
        type="button"
        onClick={onToggle}
        className="lg:hidden fixed bottom-20 left-4 z-30 w-11 h-11 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center"
        aria-label="Toggle sidebar"
      >
        <Menu className="w-5 h-5" />
      </button>
    </>
  );
}

function SidebarContent({
  activeMode,
  onModeChange,
  onClose,
  showClose,
}: {
  activeMode: AppMode;
  onModeChange: (mode: AppMode) => void;
  onClose: () => void;
  showClose: boolean;
}) {
  return (
    <div className="h-full flex flex-col bg-sidebar border-r border-sidebar-border">
      {/* Sidebar header */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-sidebar-border">
        <div>
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
            Assistant Modes
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Select a specialization
          </p>
        </div>
        {showClose && (
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground rounded-md hover:bg-sidebar-accent transition-colors"
            aria-label="Close sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Mode navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">
        <ul className="space-y-1">
          {modes.map((mode) => {
            const isActive = activeMode === mode.id;
            return (
              <li key={mode.id}>
                <button
                  type="button"
                  onClick={() => onModeChange(mode.id)}
                  className={`w-full flex items-start gap-3 px-3 py-3 rounded-lg text-left transition-all group ${
                    isActive
                      ? "bg-sidebar-primary/15 text-sidebar-primary border border-sidebar-primary/25"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground border border-transparent"
                  }`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <div
                    className={`w-8 h-8 rounded-md flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      isActive
                        ? "bg-sidebar-primary/20"
                        : "bg-sidebar-accent group-hover:bg-sidebar-primary/10"
                    }`}
                  >
                    <mode.icon
                      className={`w-4 h-4 ${
                        isActive
                          ? "text-sidebar-primary"
                          : "text-muted-foreground group-hover:text-sidebar-primary"
                      }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p
                      className={`text-sm font-semibold leading-tight ${
                        isActive ? "text-sidebar-primary" : ""
                      }`}
                    >
                      {modeNames[mode.id]}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-tight">
                      {mode.description}
                    </p>
                  </div>
                  {isActive && (
                    <div className="w-1.5 h-1.5 rounded-full bg-sidebar-primary flex-shrink-0 mt-2" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* IS Codes reference footer */}
      <div className="px-4 py-3 border-t border-sidebar-border">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
          Indian Code References
        </p>
        <div className="flex flex-wrap gap-1.5">
          {[
            "IS 456",
            "IS 875",
            "IS 1893",
            "IS 13920",
            "NBC 2016",
            "TNCDBR",
          ].map((code) => (
            <span
              key={code}
              className="text-xs px-2 py-0.5 bg-secondary border border-border text-muted-foreground rounded font-mono"
            >
              {code}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
