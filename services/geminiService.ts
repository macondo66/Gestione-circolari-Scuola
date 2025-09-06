import { GoogleGenAI, Type, Part } from "@google/genai";
import type { ExtractedCircularData } from '../types';

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    date: {
      type: Type.STRING,
      description: "La data di emissione della circolare (formato YYYY-MM-DD). Se non trovata, usa la data odierna.",
    },
    title: {
      type: Type.STRING,
      description: "Un titolo breve e conciso per la circolare.",
    },
    summary: {
      type: Type.STRING,
      description: "Una sintesi di 2-3 frasi dei punti chiave della circolare.",
    },
    keywords: {
      type: Type.ARRAY,
      items: {
        type: Type.STRING,
      },
      description: "Un elenco di 3-5 parole chiave che categorizzano il contenuto (es. 'gita', 'sciopero', 'consiglio di classe').",
    },
    actionRequired: {
      type: Type.BOOLEAN,
      description: "Indica 'true' se la circolare richiede un'azione esplicita da parte di genitori o studenti (es. firmare un modulo, pagare una quota), altrimenti 'false'.",
    },
  },
  required: ["date", "title", "summary", "keywords", "actionRequired"],
};

export async function extractCircularData(
    text: string, 
    link?: string, 
    attachmentPart?: Part
): Promise<ExtractedCircularData> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const linkContext = link
    ? `Utilizza il seguente URL come contesto aggiuntivo o per validare le informazioni estratte: ${link}`
    : '';

  const attachmentContext = attachmentPart
    ? 'Oltre al testo, analizza anche il file allegato (immagine o documento) per estrarre le informazioni. Dai priorità al contenuto del file se presente.'
    : '';
    
  const prompt = `
    Analizza il seguente testo di una circolare scolastica. Estrai le informazioni chiave e formattale secondo lo schema JSON fornito. Rispondi in italiano.
    ${linkContext}
    ${attachmentContext}

    Testo della circolare (potrebbe essere vuoto se le informazioni sono solo nel file allegato):
    ---
    ${text}
    ---
  `;

  const contents: { parts: Part[] } = { parts: [{ text: prompt }] };
  if (attachmentPart) {
      contents.parts.push(attachmentPart);
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: contents,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
      },
    });

    const jsonString = response.text;
    const parsedData = JSON.parse(jsonString);

    // Basic validation
    if (!parsedData.title || !parsedData.summary) {
        throw new Error("Failed to parse essential fields from the response.");
    }
    
    return parsedData as ExtractedCircularData;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to process the circular with Gemini API.");
  }
}