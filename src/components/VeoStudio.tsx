import React, { useState, useRef } from "react";
import { GoogleGenAI } from "@google/genai";
import { Upload, Play, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

declare global {
  interface Window {
    aistudio: {
      hasSelectedApiKey: () => Promise<boolean>;
      openSelectKey: () => Promise<void>;
    };
  }
}

export default function VeoStudio() {
  const [image, setImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setVideoUrl(null);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateVideo = async () => {
    if (!image) return;

    try {
      setIsGenerating(true);
      setError(null);
      setStatus("Checking API Key...");

      const hasKey = await window.aistudio.hasSelectedApiKey();
      if (!hasKey) {
        await window.aistudio.openSelectKey();
        // After opening, we assume they selected one or will retry
        setIsGenerating(false);
        return;
      }

      setStatus("Initializing AI...");
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      setStatus("Crafting your cinematic meal experience...");
      const base64Data = image.split(",")[1];
      
      let operation = await ai.models.generateVideos({
        model: 'veo-3.1-fast-generate-preview',
        prompt: 'A cinematic, high-speed commercial shot of this meal being prepared and served, with steam rising and vibrant colors, 4k resolution, professional lighting.',
        image: {
          imageBytes: base64Data,
          mimeType: 'image/png',
        },
        config: {
          numberOfVideos: 1,
          resolution: '1080p',
          aspectRatio: '16:9'
        }
      });

      setStatus("Polishing the frames (this may take a minute)...");
      
      while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 5000));
        operation = await ai.operations.getVideosOperation({ operation: operation });
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const response = await fetch(downloadLink, {
          method: 'GET',
          headers: {
            'x-goog-api-key': process.env.GEMINI_API_KEY as string,
          },
        });
        const blob = await response.blob();
        setVideoUrl(URL.createObjectURL(blob));
      } else {
        throw new Error("Failed to retrieve video link.");
      }

    } catch (err: any) {
      console.error(err);
      if (err.message?.includes("Requested entity was not found")) {
        setError("API Key session expired. Please re-select your key.");
        await window.aistudio.openSelectKey();
      } else {
        setError(err.message || "Something went wrong during generation.");
      }
    } finally {
      setIsGenerating(false);
      setStatus("");
    }
  };

  return (
    <div className="pt-32 pb-24 bg-accent min-h-screen text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary/20 text-primary rounded-full mb-6 border border-primary/30"
          >
            <Sparkles size={16} />
            <span className="text-sm font-bold uppercase tracking-widest">AI Video Studio</span>
          </motion.div>
          <h2 className="text-5xl font-black uppercase italic mb-4">
            Animate Your <span className="text-secondary">Meal</span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Upload a photo of your favorite GoldenBites meal and let our AI create a cinematic commercial just for you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`relative aspect-square rounded-3xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center cursor-pointer hover:border-primary transition-colors overflow-hidden ${image ? 'border-solid' : ''}`}
            >
              {image ? (
                <img src={image} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <>
                  <Upload size={48} className="text-white/40 mb-4" />
                  <p className="text-sm font-bold uppercase tracking-wider text-white/60">Upload Photo</p>
                </>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*" 
                onChange={handleImageUpload} 
              />
            </div>

            <button
              disabled={!image || isGenerating}
              onClick={generateVideo}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 py-4 text-lg"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" size={24} />
                  <span>Generating...</span>
                </>
              ) : (
                <>
                  <Play size={24} />
                  <span>Generate AI Video</span>
                </>
              )}
            </button>

            {status && (
              <p className="text-center text-sm font-medium text-secondary animate-pulse">
                {status}
              </p>
            )}

            {error && (
              <div className="p-4 bg-red-500/20 border border-red-500/30 rounded-2xl flex items-start gap-3 text-red-200">
                <AlertCircle className="shrink-0" size={20} />
                <p className="text-sm">{error}</p>
              </div>
            )}
          </div>

          {/* Result Section */}
          <div className="relative aspect-[9/16] md:aspect-auto md:h-full bg-white/5 rounded-3xl border border-white/10 overflow-hidden flex items-center justify-center">
            {videoUrl ? (
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                loop 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-8">
                <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Play size={32} className="text-white/20" />
                </div>
                <p className="text-white/40 font-bold uppercase tracking-widest">
                  Your Video Will Appear Here
                </p>
              </div>
            )}
            
            {isGenerating && (
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex flex-col items-center justify-center p-8 text-center">
                <Loader2 className="animate-spin text-primary mb-6" size={64} />
                <h3 className="text-xl font-bold uppercase italic mb-2">Creating Magic</h3>
                <p className="text-sm text-gray-400">Our AI is processing your image into a cinematic masterpiece. This usually takes 30-60 seconds.</p>
              </div>
            )}
          </div>
        </div>
        
        <div className="mt-12 p-6 bg-white/5 rounded-3xl border border-white/10">
          <h4 className="font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
            <Sparkles size={18} className="text-secondary" />
            How it works
          </h4>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-gray-400">
            <li>
              <span className="text-white font-bold block mb-1">1. Snap</span>
              Take a high-quality photo of your GoldenBites meal.
            </li>
            <li>
              <span className="text-white font-bold block mb-1">2. Upload</span>
              Upload the photo to our AI Video Studio.
            </li>
            <li>
              <span className="text-white font-bold block mb-1">3. Animate</span>
              Our AI generates a cinematic commercial featuring your meal.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
