import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { AIAssistant } from "@/components/AIAssistant";
import { Camera, Mic, FileText, Upload, Loader2, Sparkles, AlertCircle } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { useLanguage } from "@/contexts/LanguageContext";
import { supabase } from "@/integrations/supabase/client";

const predefinedProblems = [
  { id: 1, label: "Yellow leaves on my crop", labelKey: "yellowLeaves", category: "nutrient" },
  { id: 2, label: "Insects eating my plants", labelKey: "insects", category: "pest" },
  { id: 3, label: "Plants are wilting", labelKey: "wilting", category: "water" },
  { id: 4, label: "White powder on leaves", labelKey: "whitePowder", category: "disease" },
  { id: 5, label: "Crop not growing properly", labelKey: "notGrowing", category: "soil" },
  { id: 6, label: "Seeds not germinating", labelKey: "notGerminating", category: "seed" },
];

const ProblemInput = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  const [inputType, setInputType] = useState<"text" | "voice" | "image" | "predefined">("text");
  const [textInput, setTextInput] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      toast({ title: t('problemInput.imageUploaded'), description: file.name });
    }
  };

  const handleVoiceRecord = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      toast({ title: t('problemInput.recordingStarted'), description: t('problemInput.speakNow') });
      setTimeout(() => {
        setIsRecording(false);
        setTextInput("My tomato plants have yellow spots on the leaves and some insects.");
        toast({ title: t('problemInput.recordingComplete'), description: t('problemInput.voiceConverted') });
      }, 3000);
    }
  };

  const handlePredefinedSelect = (problem: typeof predefinedProblems[0]) => {
    setTextInput(problem.label);
    analyzeWithAI(problem.label);
  };

  const analyzeWithAI = async (input: string) => {
    setIsAnalyzing(true);
    
    try {
      const { data, error } = await supabase.functions.invoke("analyze-crop", {
        body: { 
          problem: input,
          imageDescription: imageFile ? "User uploaded an image of the affected crop" : undefined
        }
      });

      if (error) {
        console.error("Analysis error:", error);
        toast({ 
          title: t('common.error'), 
          description: t('problemInput.analysisError'),
          variant: "destructive" 
        });
        setIsAnalyzing(false);
        return;
      }

      if (data?.success && data?.analysis) {
        localStorage.setItem("cropAnalysis", JSON.stringify(data.analysis));
        navigate("/expert-results");
      } else if (data?.error) {
        toast({ 
          title: t('common.error'), 
          description: data.error,
          variant: "destructive" 
        });
      }
    } catch (err) {
      console.error("Failed to analyze:", err);
      toast({ 
        title: t('common.error'), 
        description: t('problemInput.analysisError'),
        variant: "destructive" 
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSubmit = () => {
    if (!textInput && !imageFile) {
      toast({ title: t('common.error'), description: t('problemInput.provideInput'), variant: "destructive" });
      return;
    }
    analyzeWithAI(textInput || "Image analysis request - please analyze the uploaded crop image");
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      
      <main className="pt-24 pb-12 px-4 md:px-8 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-display font-bold text-foreground mb-2">
            {t('problemInput.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('problemInput.subtitle')}
          </p>
        </div>

        {/* Input Type Selector */}
        <div className="flex justify-center gap-2 mb-8">
          {[
            { type: "text", icon: FileText, label: t('problemInput.text') },
            { type: "voice", icon: Mic, label: t('problemInput.voice') },
            { type: "image", icon: Camera, label: t('problemInput.image') },
            { type: "predefined", icon: AlertCircle, label: t('problemInput.commonIssues') },
          ].map((item) => (
            <Button
              key={item.type}
              variant={inputType === item.type ? "default" : "outline"}
              onClick={() => setInputType(item.type as any)}
              className="flex-1 max-w-[120px]"
            >
              <item.icon className="w-4 h-4 mr-2" />
              {item.label}
            </Button>
          ))}
        </div>

        <div className="glass-card rounded-2xl p-6 md:p-8">
          {inputType === "text" && (
            <div className="space-y-4">
              <Textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder={t('problemInput.placeholder')}
                className="min-h-[150px] text-lg"
              />
            </div>
          )}

          {inputType === "voice" && (
            <div className="text-center py-8">
              <button
                onClick={handleVoiceRecord}
                className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto transition-all ${
                  isRecording 
                    ? "bg-destructive animate-pulse" 
                    : "bg-primary hover:scale-110"
                }`}
              >
                <Mic className="w-10 h-10 text-primary-foreground" />
              </button>
              <p className="mt-4 text-muted-foreground">
                {isRecording ? t('problemInput.recording') : t('problemInput.tapToRecord')}
              </p>
              {textInput && (
                <div className="mt-4 p-4 bg-muted rounded-lg text-left">
                  <p className="text-sm text-muted-foreground">{t('problemInput.transcribed')}:</p>
                  <p className="text-foreground">{textInput}</p>
                </div>
              )}
            </div>
          )}

          {inputType === "image" && (
            <div className="text-center py-8">
              <label className="cursor-pointer">
                <div className="w-48 h-48 mx-auto border-2 border-dashed border-primary/50 rounded-2xl flex flex-col items-center justify-center hover:border-primary transition-colors">
                  {imageFile ? (
                    <div className="text-center p-4">
                      <Camera className="w-12 h-12 text-primary mx-auto mb-2" />
                      <p className="text-sm text-foreground font-medium">{imageFile.name}</p>
                    </div>
                  ) : (
                    <>
                      <Upload className="w-12 h-12 text-primary mb-2" />
                      <p className="text-muted-foreground">{t('problemInput.uploadImage')}</p>
                    </>
                  )}
                </div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </label>
              <p className="text-sm text-muted-foreground mt-4">
                {t('problemInput.photoTip')}
              </p>
            </div>
          )}

          {inputType === "predefined" && (
            <div className="space-y-3">
              <p className="text-muted-foreground mb-4 text-center">
                {t('problemInput.selectCommon')}
              </p>
              {predefinedProblems.map((problem) => (
                <button
                  key={problem.id}
                  onClick={() => handlePredefinedSelect(problem)}
                  disabled={isAnalyzing}
                  className="w-full p-4 text-left rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all disabled:opacity-50"
                >
                  <span className="text-foreground">
                    {t(`problemInput.problems.${problem.labelKey}`) || problem.label}
                  </span>
                </button>
              ))}
            </div>
          )}

          {inputType !== "predefined" && (
            <Button
              onClick={handleSubmit}
              disabled={isAnalyzing}
              size="lg"
              className="w-full mt-6"
            >
              {isAnalyzing ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  {t('problemInput.analyzing')}
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 mr-2" />
                  {t('problemInput.analyze')}
                </>
              )}
            </Button>
          )}
        </div>
      </main>

      <AIAssistant />
    </div>
  );
};

export default ProblemInput;
