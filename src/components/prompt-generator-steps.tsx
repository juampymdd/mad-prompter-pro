import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  IconCopy,
  IconCheck,
  IconSend,
  IconArrowRight,
  IconArrowLeft,
  IconLanguage,
  IconMoon,
  IconSun,
} from "@tabler/icons-react";
import {
  generateSpecsPrompt,
  generateFinalPromptTemplate,
} from "@/prompts/prompt-templates";
import { translateToEnglish } from "@/lib/translation";
import { useTheme } from "@/lib/theme-context";

interface StepData {
  idea: string;
  ideaEnglish: string;
  specsPrompt: string;
  specsFromAgent: string;
  finalPrompt: string;
  translating: boolean;
}

export function PromptGeneratorSteps() {
  const { theme, toggleTheme } = useTheme();
  const [step, setStep] = useState<1 | 2>(1);
  const [data, setData] = useState<StepData>({
    idea: "",
    ideaEnglish: "",
    specsPrompt: "",
    specsFromAgent: "",
    finalPrompt: "",
    translating: false,
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Translate idea manually
  const handleTranslate = async () => {
    if (!data.idea.trim()) return;

    setData((prev) => ({ ...prev, translating: true }));
    const translated = await translateToEnglish(data.idea);
    setData((prev) => ({
      ...prev,
      ideaEnglish: translated,
      translating: false,
    }));
  };

  // Step 1: Generate specs prompt from idea
  const generateSpecsPromptStep1 = async () => {
    if (!data.idea.trim()) return;

    // Use already translated or translate now
    let englishIdea = data.ideaEnglish;
    if (!englishIdea) {
      setData((prev) => ({ ...prev, translating: true }));
      englishIdea = await translateToEnglish(data.idea);
      setData((prev) => ({
        ...prev,
        ideaEnglish: englishIdea,
        translating: false,
      }));
    }

    const fullPrompt = generateSpecsPrompt + englishIdea;
    setData((prev) => ({
      ...prev,
      specsPrompt: fullPrompt,
    }));
  };

  // Step 2: Generate final prompt from specs
  const generateFinalPromptStep2 = () => {
    if (!data.specsFromAgent.trim()) return;

    const fullPrompt = generateFinalPromptTemplate(
      data.ideaEnglish || data.idea,
      data.specsFromAgent
    );
    setData((prev) => ({
      ...prev,
      finalPrompt: fullPrompt,
    }));
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLTextAreaElement>,
    action: () => void
  ) => {
    if (e.key === "Enter" && e.ctrlKey) {
      action();
    }
  };

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      <div className="max-w-4xl mx-auto p-4">
        {/* Header */}
        <div className="text-center space-y-2 mb-8 pt-8">
          <div className="flex justify-between items-center mb-6">
            <div />
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              PromptPro
            </h1>
            <Button
              onClick={toggleTheme}
              variant="outline"
              size="icon"
              className="dark:border-gray-700"
            >
              {theme === "light" ? (
                <IconMoon className="w-5 h-5" />
              ) : (
                <IconSun className="w-5 h-5" />
              )}
            </Button>
          </div>
          <p className="text-gray-500 dark:text-gray-400">
            Genera especificaciones y prompts profesionales para tus agentes
          </p>

          {/* Step Indicator */}
          <div className="flex justify-center items-center gap-2 mt-4">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                step === 1
                  ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                  : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-current flex items-center justify-center text-white text-sm font-bold">
                1
              </div>
              <span className="text-sm font-medium">Generar Specs</span>
            </div>

            <IconArrowRight className="w-5 h-5 text-gray-400 dark:text-gray-600" />

            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full ${
                step === 2
                  ? "bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-200"
                  : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300"
              }`}
            >
              <div className="w-6 h-6 rounded-full bg-current flex items-center justify-center text-white text-sm font-bold">
                2
              </div>
              <span className="text-sm font-medium">Generar Prompt Final</span>
            </div>
          </div>
        </div>

        {/* Step 1: Generate Specs */}
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <Card className="p-6 border border-gray-200 dark:border-gray-700 dark:bg-gray-900">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
                Paso 1: Genera el prompt para tus especificaciones
              </h2>

              <div className="space-y-4">
                {/* Idea Input */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Describe tu idea de app
                  </label>
                  <Textarea
                    placeholder="Ej: Una app de tareas colaborativas con notificaciones en tiempo real, integración con Slack, y dashboard de analytics..."
                    value={data.idea}
                    onChange={(e) =>
                      setData((prev) => ({ ...prev, idea: e.target.value }))
                    }
                    onKeyDown={(e) =>
                      handleKeyDown(e, generateSpecsPromptStep1)
                    }
                    className="resize-none min-h-[100px] max-h-[300px] rounded-lg dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
                  />
                </div>

                {/* Translate Button */}
                {data.idea.trim() && !data.ideaEnglish && (
                  <Button
                    onClick={handleTranslate}
                    disabled={data.translating}
                    variant="outline"
                    size="sm"
                    className="w-full"
                  >
                    {data.translating ? (
                      <>
                        <IconLanguage className="w-4 h-4 mr-2 animate-spin" />
                        Traduciendo...
                      </>
                    ) : (
                      <>
                        <IconLanguage className="w-4 h-4 mr-2" />
                        Traducir al inglés
                      </>
                    )}
                  </Button>
                )}

                <Button
                  onClick={generateSpecsPromptStep1}
                  disabled={!data.idea.trim() || data.translating}
                  size="lg"
                  className="w-full"
                >
                  <IconSend className="w-4 h-4 mr-2" />
                  Generar Prompt para Specs (Ctrl+Enter)
                </Button>
              </div>
            </Card>

            {/* Generated Specs Prompt */}
            {data.specsPrompt && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <Separator />

                {data.ideaEnglish && data.ideaEnglish !== data.idea && (
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2 flex items-center gap-2">
                      <IconLanguage className="w-4 h-4" />
                      Tu idea en inglés
                    </h3>
                    <Card className="p-3 bg-blue-50 dark:bg-blue-900 border-blue-200 dark:border-blue-700">
                      <p className="text-sm text-gray-700 dark:text-gray-200 italic">
                        {data.ideaEnglish}
                      </p>
                    </Card>
                  </div>
                )}

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-3">
                    📋 Prompt para tu agente
                  </h3>
                  <Card className="p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-900 dark:to-purple-900 border-blue-200 dark:border-blue-700 relative group">
                    <p className="text-sm leading-relaxed text-gray-800 dark:text-gray-200 whitespace-pre-wrap font-mono">
                      {data.specsPrompt}
                    </p>
                    <Button
                      onClick={() => copyToClipboard(data.specsPrompt, "step1")}
                      variant="outline"
                      size="sm"
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      {copiedId === "step1" ? (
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

                <div className="bg-blue-50 dark:bg-blue-900 border border-blue-200 dark:border-blue-700 rounded-lg p-4">
                  <p className="text-sm text-blue-900 dark:text-blue-100">
                    <strong>📌 Siguiente paso:</strong> Copia el prompt
                    anterior, pásalo a tu agente IA, y espera que genere las
                    especificaciones técnicas. Luego ingresa las specs en el
                    siguiente paso.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Ingresa las especificaciones generadas por el agente
                  </label>
                  <Textarea
                    placeholder="Pega aquí las especificaciones que generó tu agente IA..."
                    value={data.specsFromAgent}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        specsFromAgent: e.target.value,
                      }))
                    }
                    className="resize-none min-h-[200px] max-h-[400px] rounded-lg dark:bg-gray-800 dark:text-gray-100 dark:border-gray-700"
                  />
                </div>

                <Button
                  onClick={() => setStep(2)}
                  disabled={!data.specsFromAgent.trim()}
                  size="lg"
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600"
                >
                  Continuar al Paso 2
                  <IconArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Step 2: Generate Final Prompt */}
        {step === 2 && (
          <div className="space-y-4 animate-in fade-in duration-300">
            <Card className="p-6 border border-gray-200 dark:border-gray-700 dark:bg-gray-900">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
                Paso 2: Genera el prompt final para desarrollo
              </h2>

              <div className="space-y-4 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg mb-4">
                <div>
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Idea original
                  </h4>
                  <Card className="p-3 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600">
                    <p className="text-sm text-gray-700 dark:text-gray-200">
                      {data.idea}
                    </p>
                  </Card>
                </div>

                <Separator />

                <div>
                  <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Especificaciones generadas
                  </h4>
                  <Card className="p-3 bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600 max-h-[200px] overflow-y-auto">
                    <p className="text-sm text-gray-700 dark:text-gray-200 whitespace-pre-wrap">
                      {data.specsFromAgent}
                    </p>
                  </Card>
                </div>
              </div>

              <Button
                onClick={generateFinalPromptStep2}
                disabled={!data.specsFromAgent.trim()}
                size="lg"
                className="w-full"
              >
                <IconSend className="w-4 h-4 mr-2" />
                Generar Prompt Final (Ctrl+Enter)
              </Button>
            </Card>

            {/* Generated Final Prompt */}
            {data.finalPrompt && (
              <div className="space-y-4 animate-in fade-in duration-300">
                <Separator />

                <div>
                  <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100 mb-3">
                    🚀 Prompt Final para Desarrollo
                  </h3>
                  <Card className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900 dark:to-emerald-900 border-green-200 dark:border-green-700 relative group">
                    <p className="text-sm leading-relaxed text-gray-800 dark:text-gray-200 whitespace-pre-wrap font-mono">
                      {data.finalPrompt}
                    </p>
                    <Button
                      onClick={() => copyToClipboard(data.finalPrompt, "step2")}
                      variant="outline"
                      size="sm"
                      className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      {copiedId === "step2" ? (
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

                <div className="bg-green-50 dark:bg-green-900 border border-green-200 dark:border-green-700 rounded-lg p-4">
                  <p className="text-sm text-green-900 dark:text-green-100">
                    <strong>✅ Listo para usar:</strong> Este es tu prompt
                    final. Cópialo y pásalo a tu agente IA para que genere el
                    código completo de la aplicación.
                  </p>
                </div>

                <div className="flex gap-2">
                  <Button
                    onClick={() => setStep(1)}
                    variant="outline"
                    size="lg"
                    className="flex-1"
                  >
                    <IconArrowLeft className="w-4 h-4 mr-2" />
                    Volver
                  </Button>
                  <Button
                    onClick={() => {
                      setData({
                        idea: "",
                        ideaEnglish: "",
                        specsPrompt: "",
                        specsFromAgent: "",
                        finalPrompt: "",
                        translating: false,
                      });
                      setStep(1);
                    }}
                    size="lg"
                    className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600"
                  >
                    Crear Nuevo Proyecto
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
