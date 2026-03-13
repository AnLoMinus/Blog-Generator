import { motion } from "motion/react";
import { HistoryItem, getHistory, deleteFromHistory, clearHistory } from "../lib/storage";
import { Trash2, Clock, FileText, ArrowRight, Calendar } from "lucide-react";
import { useState, useEffect } from "react";

interface HistoryProps {
  onSelect: (item: HistoryItem) => void;
  onBack: () => void;
}

export function History({ onSelect, onBack }: HistoryProps) {
  const [items, setItems] = useState<HistoryItem[]>([]);

  useEffect(() => {
    setItems(getHistory());
  }, []);

  const handleDelete = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (window.confirm("האם למחוק פריט זה מההיסטוריה?")) {
      deleteFromHistory(id);
      setItems(getHistory());
    }
  };

  const handleClearAll = () => {
    if (window.confirm("האם למחוק את כל ההיסטוריה? פעולה זו אינה הפיכה.")) {
      clearHistory();
      setItems([]);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex flex-col h-full bg-white"
    >
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors"
          >
            <ArrowRight size={20} />
          </button>
          <div className="flex flex-col">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <Clock size={18} />
              היסטוריית פוסטים
            </h3>
            <span className="text-xs text-slate-500">נשמרים מקומית בדפדפן</span>
          </div>
        </div>
        
        {items.length > 0 && (
          <button
            onClick={handleClearAll}
            className="text-xs text-red-500 hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
          >
            <Trash2 size={14} />
            נקה הכל
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6 bg-slate-50">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400 gap-4">
            <Clock size={48} className="opacity-20" />
            <p>אין עדיין פוסטים בהיסטוריה</p>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto space-y-4">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => onSelect(item)}
                className="bg-white p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:shadow-md transition-all cursor-pointer group relative"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-slate-800 line-clamp-1" dir="rtl">
                    {item.filename}
                  </h4>
                  <button
                    onClick={(e) => handleDelete(e, item.id)}
                    className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                    title="מחק"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                
                <p className="text-sm text-slate-500 line-clamp-2 mb-3" dir="rtl">
                  {item.prompt}
                </p>
                
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    {new Date(item.timestamp).toLocaleDateString('he-IL')}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {new Date(item.timestamp).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
