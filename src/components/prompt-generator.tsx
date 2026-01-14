import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { IconCopy, IconCheck, IconSend } from "@tabler/icons-react";

interface PromptResult {
  original: string;
  improved: string;
}

export function PromptGenerator() {
  const [idea, setIdea] = useState("");
  const [result, setResult] = useState<PromptResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.max(textareaRef.current.scrollHeight, 80) + "px";
    }
  }, [idea]);

  const generatePrompt = async () => {
    if (!idea.trim()) return;

    setLoading(true);
    try {
      // Simulamos un delay para que se vea que está procesando
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Aquí iría la lógica de mejora del prompt
      // Por ahora, usamos una función local que expande el prompt
      const improvedPrompt = improvePrompt(idea);

      setResult({
        original: idea,
        improved: improvedPrompt,
      });
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result?.improved) {
      navigator.clipboard.writeText(result.improved);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && e.ctrlKey) {
      generatePrompt();
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-4">
      <div className="space-y-4">
        {/* Header */}
        <div className="text-center space-y-2 mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            PromptPro
          </h1>
          <p className="text-gray-500">
            Transforma tus ideas en prompts poderosos para tus agentes
          </p>
        </div>

        {/* Input Section */}
        <Card className="p-4 border border-gray-200">
          <div className="space-y-3">
            <Textarea
              ref={textareaRef}
              placeholder="Describe tu idea de app... (Ctrl+Enter para generar)"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              onKeyDown={handleKeyDown}
              className="resize-none min-h-[80px] max-h-[300px] rounded-lg"
            />
            <Button
              onClick={generatePrompt}
              disabled={!idea.trim() || loading}
              className="w-full"
              size="lg"
            >
              {loading ? (
                <>
                  <span className="animate-spin inline-block mr-2">⏳</span>
                  Generando prompt...
                </>
              ) : (
                <>
                  <IconSend className="w-4 h-4 mr-2" />
                  Generar Prompt
                </>
              )}
            </Button>
          </div>
        </Card>

        {/* Result Section */}
        {result && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <Separator />

            <div className="space-y-3">
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                  Tu idea original
                </h3>
                <Card className="p-3 bg-gray-50 border-gray-200">
                  <p className="text-sm text-gray-700">{result.original}</p>
                </Card>
              </div>

              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">
                  Prompt mejorado
                </h3>
                <Card className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200 relative">
                  <p className="text-sm leading-relaxed text-gray-800 whitespace-pre-wrap">
                    {result.improved}
                  </p>
                  <Button
                    onClick={copyToClipboard}
                    variant="outline"
                    size="sm"
                    className="absolute top-3 right-3"
                  >
                    {copied ? (
                      <>
                        <IconCheck className="w-4 h-4 mr-1" />
                        Copiado
                      </>
                    ) : (
                      <>
                        <IconCopy className="w-4 h-4 mr-1" />
                        Copiar
                      </>
                    )}
                  </Button>
                </Card>
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full"
              onClick={() => {
                setIdea("");
                setResult(null);
              }}
            >
              Generar otro
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

// Función para mejorar el prompt
function improvePrompt(idea: string): string {
  const systemContext = `You are an expert at creating detailed, effective prompts for AI agents. 
Your task is to take a user's app idea and transform it into a comprehensive, well-structured prompt.`;

  const improvedPrompt = `${systemContext}

## App Idea
${idea}

## Expanded Prompt for Agent

Eres un experto en desarrollo de aplicaciones. Tu tarea es ayudar a construir la siguiente aplicación:

**Descripción General:**
${idea}

**Responsabilidades:**
1. Analizar la idea y proponer una arquitectura clara
2. Sugerir tecnologías y herramientas apropiadas
3. Identificar componentes clave y funcionalidades principales
4. Proponer un plan de implementación paso a paso
5. Anticipar desafíos y sugerir soluciones

**Entregables esperados:**
- Análisis detallado de requisitos
- Propuesta técnica completa
- Roadmap de desarrollo
- Consideraciones de escalabilidad y rendimiento
- Mejores prácticas aplicables

Por favor, proporciona respuestas estructuradas, prácticas y listas para implementar.`;

  return improvedPrompt;
}
