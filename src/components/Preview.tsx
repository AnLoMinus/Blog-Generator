import { useState } from "react";
import ReactMarkdown from "react-markdown";
import { Download, Copy, Check, ArrowRight, Share2, Loader2, Linkedin, Twitter, Facebook } from "lucide-react";
import { BlogPost, generateSocialPosts, SocialPosts } from "../lib/gemini";
import { motion } from "motion/react";

interface PreviewProps {
  post: BlogPost;
  onBack: () => void;
}

export function Preview({ post, onBack }: PreviewProps) {
  const [copied, setCopied] = useState(false);
  const [socialPosts, setSocialPosts] = useState<SocialPosts | null>(null);
  const [isGeneratingSocial, setIsGeneratingSocial] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(post.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([post.content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = post.filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleGenerateSocial = async () => {
    setIsGeneratingSocial(true);
    try {
      const posts = await generateSocialPosts(post.content);
      setSocialPosts(posts);
    } catch (error) {
      console.error("Failed to generate social posts", error);
    } finally {
      setIsGeneratingSocial(false);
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
            <h3 className="font-semibold text-slate-800">תצוגה מקדימה</h3>
            <span className="text-xs text-slate-500 font-mono">{post.filename}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <button
            onClick={handleGenerateSocial}
            disabled={isGeneratingSocial || !!socialPosts}
            className="p-2 hover:bg-slate-100 rounded-lg text-indigo-600 transition-colors flex items-center gap-2 text-sm disabled:opacity-50"
            title="צור פוסטים לרשתות חברתיות"
          >
            {isGeneratingSocial ? <Loader2 size={18} className="animate-spin" /> : <Share2 size={18} />}
            <span className="hidden sm:inline">סושיאל</span>
          </button>
          <div className="h-6 w-px bg-slate-200 mx-1"></div>
          <button
            onClick={handleCopy}
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-600 transition-colors flex items-center gap-2 text-sm"
          >
            {copied ? <Check size={18} className="text-green-500" /> : <Copy size={18} />}
            <span className="hidden sm:inline">העתק</span>
          </button>
          <button
            onClick={handleDownload}
            className="py-2 px-4 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-sm font-medium flex items-center gap-2 transition-colors"
          >
            <Download size={18} />
            <span>הורד קובץ</span>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-8 bg-slate-50">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-100 p-8 min-h-[500px]">
            <div className="prose prose-slate max-w-none prose-headings:font-bold prose-a:text-indigo-600 hover:prose-a:text-indigo-500" dir="rtl">
              <ReactMarkdown>{post.content}</ReactMarkdown>
            </div>
          </div>

          <div className="space-y-4">
            {socialPosts && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                <h3 className="font-bold text-slate-700 mb-2">פוסטים לרשתות</h3>
                
                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-2 text-[#0077b5] font-medium">
                    <Linkedin size={18} />
                    <span>LinkedIn</span>
                  </div>
                  <p className="text-sm text-slate-600 whitespace-pre-wrap" dir="rtl">{socialPosts.linkedin}</p>
                  <button 
                    onClick={() => navigator.clipboard.writeText(socialPosts.linkedin)}
                    className="mt-2 text-xs text-slate-400 hover:text-indigo-600 flex items-center gap-1"
                  >
                    <Copy size={12} /> העתק
                  </button>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-2 text-black font-medium">
                    <Twitter size={18} />
                    <span>Twitter / X</span>
                  </div>
                  <p className="text-sm text-slate-600 whitespace-pre-wrap" dir="rtl">{socialPosts.twitter}</p>
                  <button 
                    onClick={() => navigator.clipboard.writeText(socialPosts.twitter)}
                    className="mt-2 text-xs text-slate-400 hover:text-indigo-600 flex items-center gap-1"
                  >
                    <Copy size={12} /> העתק
                  </button>
                </div>

                <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-2 mb-2 text-[#1877F2] font-medium">
                    <Facebook size={18} />
                    <span>Facebook</span>
                  </div>
                  <p className="text-sm text-slate-600 whitespace-pre-wrap" dir="rtl">{socialPosts.facebook}</p>
                  <button 
                    onClick={() => navigator.clipboard.writeText(socialPosts.facebook)}
                    className="mt-2 text-xs text-slate-400 hover:text-indigo-600 flex items-center gap-1"
                  >
                    <Copy size={12} /> העתק
                  </button>
                </div>
              </motion.div>
            )}
            
            {!socialPosts && !isGeneratingSocial && (
               <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 text-center">
                 <Share2 size={32} className="mx-auto text-indigo-300 mb-3" />
                 <h4 className="font-medium text-indigo-900 mb-1">רוצה לשתף?</h4>
                 <p className="text-sm text-indigo-700 mb-4">צור פוסטים מותאמים ללינקדאין, טוויטר ופייסבוק בלחיצת כפתור.</p>
                 <button
                  onClick={handleGenerateSocial}
                  className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium transition-colors"
                 >
                   צור פוסטים
                 </button>
               </div>
            )}

            {isGeneratingSocial && (
               <div className="bg-white border border-slate-100 rounded-xl p-8 text-center flex flex-col items-center justify-center h-40">
                 <Loader2 size={32} className="animate-spin text-indigo-600 mb-3" />
                 <p className="text-sm text-slate-500">מנסח פוסטים חכמים...</p>
               </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
