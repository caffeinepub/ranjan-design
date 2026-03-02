import { BookOpen, Building2, Calculator, Ruler } from "lucide-react";
import { motion } from "motion/react";

interface Props {
  onLanguageSelect: (lang: string) => void;
  selectedLanguage: string;
}

const features = [
  {
    icon: Building2,
    title: "Building Planning",
    desc: "Room layouts, area statements, and NBC-compliant design guidance",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    icon: Ruler,
    title: "Structural Concept",
    desc: "Preliminary column, beam, slab, and footing sizing per IS codes",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
  },
  {
    icon: Calculator,
    title: "Cost Estimation",
    desc: "Approximate quantities and Chennai ₹/sqft construction rates",
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
];

const languages = ["English", "Tamil", "Tanglish"];

export function WelcomePanel({ onLanguageSelect, selectedLanguage }: Props) {
  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-2xl w-full text-center">
        {/* Logo + Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          <div className="w-20 h-20 mx-auto mb-4 relative">
            <img
              src="/assets/generated/ranjan-design-logo-transparent.dim_80x80.png"
              alt="Ranjan Design"
              className="w-full h-full object-contain"
            />
          </div>
          <h1 className="font-display text-4xl font-bold text-foreground tracking-tight mb-2">
            Welcome to <span className="text-primary">Ranjan Design</span>
          </h1>
          <p className="text-xl text-muted-foreground font-medium">
            Your Civil Engineering Design & Learning Assistant
          </p>
          <div className="inline-flex items-center gap-2 mt-3 px-4 py-1.5 bg-primary/10 rounded-full border border-primary/20">
            <Building2 className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-semibold text-primary tracking-wide uppercase">
              Focused on Indian Residential Buildings
            </span>
          </div>
        </motion.div>

        {/* Feature cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-3 gap-4 mb-8"
        >
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="bg-card border border-border rounded-xl p-4 text-left hover:border-primary/30 transition-colors"
            >
              <div
                className={`w-10 h-10 rounded-lg ${feat.bg} flex items-center justify-center mb-3`}
              >
                <feat.icon className={`w-5 h-5 ${feat.color}`} />
              </div>
              <h3 className="font-display font-bold text-foreground text-sm mb-1">
                {feat.title}
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Language selector */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="bg-card border border-border rounded-xl p-5"
        >
          <div className="flex items-center gap-2 mb-3 justify-center">
            <BookOpen className="w-4 h-4 text-primary" />
            <p className="text-sm font-semibold text-foreground">
              Select your preferred language to get started
            </p>
          </div>
          <div className="flex gap-3 justify-center">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onLanguageSelect(lang)}
                className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  selectedLanguage === lang
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80 border border-border"
                }`}
              >
                {lang}
                {lang === "Tamil" && " (தமிழ்)"}
                {lang === "Tanglish" && " (Mixed)"}
              </button>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            You can change language anytime from the header
          </p>
        </motion.div>

        {/* Disclaimer note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-xs text-muted-foreground mt-4"
        >
          For educational and preliminary design use only. Always consult a
          licensed engineer for final designs.
        </motion.p>
      </div>
    </div>
  );
}
