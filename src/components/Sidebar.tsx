import { motion } from "motion/react";
import { ChevronRight, ChevronLeft, Clock } from "lucide-react";
import { cn } from "../lib/utils";
import { templates } from "../lib/templates";

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  onSelectTemplate: (prompt: string, instructions: string) => void;
  onOpenHistory: () => void;
}

export function Sidebar({ isOpen, setIsOpen, onSelectTemplate, onOpenHistory }: SidebarProps) {
  return (
    <motion.div
      initial={{ width: isOpen ? 280 : 60 }}
      animate={{ width: isOpen ? 280 : 60 }}
      className="h-screen bg-slate-900 text-white border-r border-slate-800 flex flex-col relative z-20 shadow-xl"
    >
      <div className="p-4 flex items-center justify-between border-b border-slate-800">
        {isOpen && <h2 className="font-bold text-lg truncate">תבניות פוסטים</h2>}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-slate-800 rounded-lg transition-colors"
        >
          {isOpen ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
        </button>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        {templates.map((template) => (
          <button
            key={template.id}
            onClick={() => onSelectTemplate(template.prompt, template.instructions)}
            className={cn(
              "w-full flex items-center gap-3 p-3 hover:bg-slate-800 transition-colors text-right",
              !isOpen && "justify-center"
            )}
            title={!isOpen ? template.label : undefined}
          >
            <template.icon size={20} className="shrink-0 text-indigo-400" />
            {isOpen && <span className="truncate text-sm">{template.label}</span>}
          </button>
        ))}
        
        <div className="my-2 border-t border-slate-800 mx-4"></div>
        
        <button
          onClick={onOpenHistory}
          className={cn(
            "w-full flex items-center gap-3 p-3 hover:bg-slate-800 transition-colors text-right text-slate-300 hover:text-white",
            !isOpen && "justify-center"
          )}
          title={!isOpen ? "היסטוריה" : undefined}
        >
          <Clock size={20} className="shrink-0" />
          {isOpen && <span className="truncate text-sm">היסטוריית פוסטים</span>}
        </button>
      </div>

      {isOpen && (
        <div className="p-4 border-t border-slate-800 text-xs text-slate-500 text-center">
          AnLoMinus Blog Generator v1.5
        </div>
      )}
    </motion.div>
  );
}
