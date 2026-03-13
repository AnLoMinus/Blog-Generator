import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { Editor } from "./components/Editor";
import { Preview } from "./components/Preview";
import { History } from "./components/History";
import { BlogPost } from "./lib/gemini";
import { HistoryItem } from "./lib/storage";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [selectedPrompt, setSelectedPrompt] = useState("");
  const [selectedInstructions, setSelectedInstructions] = useState("");
  const [generatedPost, setGeneratedPost] = useState<BlogPost | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  const handleSelectTemplate = (prompt: string, instructions: string) => {
    setSelectedPrompt(prompt);
    setSelectedInstructions(instructions);
    setGeneratedPost(null);
    setShowHistory(false);
  };

  const handleGenerate = (post: BlogPost) => {
    setGeneratedPost(post);
    setShowHistory(false);
  };

  const handleBackToEditor = () => {
    setGeneratedPost(null);
    setShowHistory(false);
  };

  const handleOpenHistory = () => {
    setShowHistory(true);
    setGeneratedPost(null);
  };

  const handleSelectHistoryItem = (item: HistoryItem) => {
    setGeneratedPost(item);
    setShowHistory(false);
  };

  const handleBackFromHistory = () => {
    setShowHistory(false);
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-sans" dir="rtl">
      <Sidebar 
        isOpen={isSidebarOpen} 
        setIsOpen={setIsSidebarOpen} 
        onSelectTemplate={handleSelectTemplate}
        onOpenHistory={handleOpenHistory}
      />
      
      <main className="flex-1 flex flex-col h-full overflow-hidden relative">
        <header className="bg-white border-b border-slate-200 p-4 flex items-center justify-between shadow-sm z-10">
          <h1 className="text-xl font-bold text-slate-800 flex items-center gap-2">
            <span className="text-indigo-600 text-2xl">✨</span>
            AnLoMinus Blog Generator
          </h1>
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com/AnLoMinus/Blog" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-slate-500 hover:text-indigo-600 transition-colors"
            >
              GitHub Repo
            </a>
            <a 
              href="https://anlominus.github.io/Blog/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-slate-500 hover:text-indigo-600 transition-colors"
            >
              Live Blog
            </a>
          </div>
        </header>

        <div className="flex-1 overflow-hidden relative">
          <AnimatePresence mode="wait">
            {showHistory ? (
              <motion.div 
                key="history"
                className="absolute inset-0 w-full h-full"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <History onSelect={handleSelectHistoryItem} onBack={handleBackFromHistory} />
              </motion.div>
            ) : generatedPost ? (
              <motion.div 
                key="preview"
                className="absolute inset-0 w-full h-full"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ duration: 0.3 }}
              >
                <Preview post={generatedPost} onBack={handleBackToEditor} />
              </motion.div>
            ) : (
              <motion.div 
                key="editor"
                className="absolute inset-0 w-full h-full overflow-y-auto"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <Editor 
                  initialPrompt={selectedPrompt} 
                  initialInstructions={selectedInstructions}
                  onGenerate={handleGenerate} 
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
