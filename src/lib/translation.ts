// Translation utility using browser Translation API with fallback
export async function translateToEnglish(text: string): Promise<string> {
  try {
    // First, try the Chrome Translation API
    if ("translation" in navigator) {
      try {
        const translator = await (
          navigator as any
        ).translation.createTranslator({
          sourceLanguage: "es",
          targetLanguage: "en",
        });
        const translatedText = await translator.translate(text);
        return translatedText;
      } catch (error) {
        console.warn("Chrome Translation API failed:", error);
      }
    }

    // Fallback: Try language detector + translator
    if ("ai" in window && (window.ai as any)?.translator) {
      try {
        // Detect language
        if ((window.ai as any)?.languageDetector) {
          const detector = await (window.ai as any).languageDetector.create();
          const detectionResult = await detector.detect(text);
          const detectedLang = detectionResult[0]?.language || "es";

          // If already in English, return original
          if (detectedLang === "en") {
            return text;
          }

          // Create translator to English
          const translator = await (window.ai as any).translator.create({
            sourceLanguage: detectedLang,
            targetLanguage: "en",
          });

          const translatedText = await translator.translate(text);
          return translatedText;
        }
      } catch (error) {
        console.warn("AI Translator API failed:", error);
      }
    }

    // If no APIs available, return original text
    console.warn("No translation APIs available");
    return text;
  } catch (error) {
    console.error("Translation error:", error);
    return text;
  }
}

// Declare window types for Translation API
declare global {
  interface Navigator {
    translation?: {
      createTranslator: (options: {
        sourceLanguage: string;
        targetLanguage: string;
      }) => Promise<{
        translate: (text: string) => Promise<string>;
      }>;
    };
  }

  interface Window {
    ai?: {
      translator?: {
        create: (options: {
          sourceLanguage: string;
          targetLanguage: string;
        }) => Promise<{
          translate: (text: string) => Promise<string>;
        }>;
      };
      languageDetector?: {
        create: () => Promise<{
          detect: (text: string) => Promise<Array<{ language: string }>>;
        }>;
      };
    };
  }
}
