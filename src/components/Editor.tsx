import { useState, useEffect } from "react";
import { Loader2, Send, Trash2, Save } from "lucide-react";
import { generateBlogPost, BlogPost } from "../lib/gemini";
import { saveToHistory } from "../lib/storage";
import { motion } from "motion/react";
import { templates } from "../lib/templates";

interface EditorProps {
  initialPrompt: string;
  initialInstructions?: string;
  onGenerate: (post: BlogPost) => void;
}

const tones = [
  { id: "professional", label: "מקצועי", emoji: "👔" },
  { id: "casual", label: "קליל/אישי", emoji: "☕" },
  { id: "enthusiastic", label: "מתלהב", emoji: "🔥" },
  { id: "spiritual", label: "רוחני/הוליסטי", emoji: "🧘" },
  { id: "humorous", label: "הומוריסטי", emoji: "😄" },
];

const lengths = [
  { id: "short", label: "קצר (~300 מילים)" },
  { id: "medium", label: "בינוני (~600 מילים)" },
  { id: "long", label: "ארוך (~1000 מילים)" },
];

export function Editor({ initialPrompt, initialInstructions, onGenerate }: EditorProps) {
  const [prompt, setPrompt] = useState(initialPrompt);
  const [instructions, setInstructions] = useState(initialInstructions || "");
  const [selectedTone, setSelectedTone] = useState<string>("");
  const [selectedLength, setSelectedLength] = useState<string>("medium");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);

  // Load draft from localStorage on mount if no initial props
  useEffect(() => {
    if (!initialPrompt && !initialInstructions) {
      const savedDraft = localStorage.getItem("blog-generator-draft");
      if (savedDraft) {
        try {
          const { prompt: savedPrompt, instructions: savedInstructions, tone: savedTone, length: savedLength } = JSON.parse(savedDraft);
          if (savedPrompt) setPrompt(savedPrompt);
          if (savedInstructions) setInstructions(savedInstructions);
          if (savedTone) setSelectedTone(savedTone);
          if (savedLength) setSelectedLength(savedLength);
        } catch (e) {
          console.error("Failed to parse draft", e);
        }
      }
    }
  }, []);

  // Update state when props change (template selection)
  useEffect(() => {
    if (initialPrompt) {
      setPrompt(initialPrompt);
    }
    if (initialInstructions) {
      setInstructions(initialInstructions);
    }
  }, [initialPrompt, initialInstructions]);

  // Set default instructions if empty on mount and nothing loaded
  useEffect(() => {
    if (!instructions && !initialInstructions && !localStorage.getItem("blog-generator-draft")) {
      setInstructions("הוסף דגשים מיוחדים, טון דיבור רצוי (למשל: מקצועי, הומוריסטי, רוחני), או מילות מפתח שחשוב לכלול.");
    }
  }, []);

  // Auto-save to localStorage
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (prompt || instructions) {
        localStorage.setItem("blog-generator-draft", JSON.stringify({ prompt, instructions, tone: selectedTone, length: selectedLength }));
        setLastSaved(new Date());
      }
    }, 1000); // Debounce save

    return () => clearTimeout(timeoutId);
  }, [prompt, instructions, selectedTone, selectedLength]);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    
    setIsLoading(true);
    setError(null);
    
    try {
      // Append tone to instructions if selected
      let finalInstructions = instructions;
      if (selectedTone) {
        const toneLabel = tones.find(t => t.id === selectedTone)?.label;
        finalInstructions += `\n\nTone of voice: ${toneLabel}`;
      }
      
      const lengthLabel = lengths.find(l => l.id === selectedLength)?.label;
      finalInstructions += `\n\nTarget Length: ${lengthLabel}`;

      const post = await generateBlogPost(prompt, finalInstructions);
      
      // Save to history
      saveToHistory(post, prompt);
      
      onGenerate(post);
    } catch (err) {
      setError("שגיאה ביצירת הפוסט. נסה שוב.");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTemplateSelect = (templatePrompt: string, templateInstructions: string) => {
    setPrompt(templatePrompt);
    setInstructions(templateInstructions);
  };

  const handleClear = () => {
    if (window.confirm("האם אתה בטוח שברצונך לנקות את הטופס?")) {
      setPrompt("");
      setInstructions("");
      setSelectedTone("");
      setSelectedLength("medium");
      localStorage.removeItem("blog-generator-draft");
      setLastSaved(null);
    }
  };

  return (
    <div className="flex flex-col h-full p-6 gap-6 max-w-4xl mx-auto w-full">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-6"
      >
        {/* Quick Template Selection */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-3">
            בחר נושא להתחלה מהירה
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {templates.map((template) => (
              <motion.button
                key={template.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => handleTemplateSelect(template.prompt, template.instructions)}
                className="flex flex-col items-center justify-center p-4 bg-white border border-slate-200 rounded-xl hover:border-indigo-400 hover:shadow-md transition-all gap-2 group"
              >
                <template.icon className="text-slate-400 group-hover:text-indigo-500 transition-colors" size={24} />
                <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900">{template.label}</span>
              </motion.button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="block text-sm font-medium text-slate-700">
              נושא הפוסט / הנחיה ראשית
            </label>
            <div className="flex items-center gap-3">
              {lastSaved && (
                <span className="text-xs text-slate-400 flex items-center gap-1">
                  <Save size={12} />
                  נשמר לאחרונה: {lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
              <button 
                onClick={handleClear}
                className="text-xs text-slate-400 hover:text-red-500 flex items-center gap-1 transition-colors"
                title="נקה טופס"
              >
                <Trash2 size={14} />
                נקה הכל
              </button>
            </div>
          </div>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            className="w-full h-32 p-4 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all resize-none text-right"
            placeholder="על מה תרצה לכתוב היום?"
            dir="rtl"
          />
          <div className="text-left text-xs text-slate-400 mt-1 font-mono">
            {prompt.length} תווים
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-2">
              הוראות נוספות לבינה
            </label>
            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              className="w-full h-32 p-4 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 transition-all resize-none text-right text-sm font-mono bg-slate-50"
              placeholder="למשל: הוסף יותר אימוג'ים, הדגש את הפן הטכני, השתמש בשפה הומוריסטית..."
              dir="rtl"
            />
            <div className="text-left text-xs text-slate-400 mt-1 font-mono">
              {instructions.length} תווים
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                אורך פוסט
              </label>
              <div className="flex flex-col gap-2">
                {lengths.map((len) => (
                  <button
                    key={len.id}
                    onClick={() => setSelectedLength(len.id)}
                    className={`p-2 rounded-lg text-sm font-medium transition-all text-right ${
                      selectedLength === len.id
                        ? "bg-indigo-100 text-indigo-700 border border-indigo-200"
                        : "bg-white border border-slate-200 text-slate-600 hover:border-indigo-300"
                    }`}
                  >
                    {len.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                טון דיבור
              </label>
              <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                {tones.map((tone) => (
                  <button
                    key={tone.id}
                    onClick={() => setSelectedTone(selectedTone === tone.id ? "" : tone.id)}
                    className={`p-2 rounded-lg text-sm font-medium transition-all flex items-center justify-between ${
                      selectedTone === tone.id
                        ? "bg-indigo-100 text-indigo-700 border border-indigo-200"
                        : "bg-white border border-slate-200 text-slate-600 hover:border-indigo-300"
                    }`}
                  >
                    <span>{tone.label}</span>
                    <span>{tone.emoji}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {error && (
          <div className="p-3 bg-red-50 text-red-600 rounded-lg text-sm text-right">
            {error}
          </div>
        )}

        <button
          onClick={handleGenerate}
          disabled={isLoading || !prompt.trim()}
          className="w-full py-3 px-6 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-indigo-200"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span>יוצר את הקסם...</span>
            </>
          ) : (
            <>
              <Send size={20} />
              <span>צור פוסט</span>
            </>
          )}
        </button>
      </motion.div>
    </div>
  );
}
