import React, { useState, useCallback } from 'react';
import { ExtractedCircularData } from './types';
import { extractCircularData } from './services/geminiService';
import { sendToGoogleSheet } from './services/googleSheetsService';
import CircularForm from './components/CircularForm';
import ResultsDisplay from './components/ResultsDisplay';
import Loader from './components/Loader';
import { Header } from './components/Header';
import { PlanSection } from './components/PlanSection';
import { AboutSection } from './components/AboutSection';
import type { Part } from '@google/genai';

declare global {
  interface Window {
    pdfjsLib: any;
  }
}

const App: React.FC = () => {
  const [circularText, setCircularText] = useState<string>('');
  const [circularLink, setCircularLink] = useState<string>('');
  const [attachment, setAttachment] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [extractedData, setExtractedData] = useState<ExtractedCircularData | null>(null);
  
  const [googleClientId, setGoogleClientId] = useState<string>('');
  const [sheetUrl, setSheetUrl] = useState<string>('');
  const [sheetName, setSheetName] = useState<string>('');
  const [isSendingToSheet, setIsSendingToSheet] = useState<boolean>(false);
  const [sendToSheetError, setSendToSheetError] = useState<string | null>(null);
  const [sendToSheetSuccess, setSendToSheetSuccess] = useState<boolean>(false);

  const fileToGenerativePart = async (file: File): Promise<Part> => {
    const base64EncodedData = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve((reader.result as string).split(',')[1]);
        reader.onerror = (error) => reject(error);
        reader.readAsDataURL(file);
    });

    return {
        inlineData: {
            mimeType: file.type,
            data: base64EncodedData,
        },
    };
  };

  const extractTextFromPdf = async (file: File): Promise<string> => {
    if (!window.pdfjsLib) {
      throw new Error("La libreria PDF.js non è stata caricata. Riprova tra qualche istante.");
    }
    const { pdfjsLib } = window;
    pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@4.4.168/build/pdf.worker.min.js`;
    
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument(arrayBuffer).promise;
    let allText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items.map((item: { str: string }) => item.str).join(' ');
        allText += pageText + '\n\n';
    }
    return allText;
  };

  const handleSubmit = useCallback(async () => {
    if (!circularText.trim() && !attachment) {
      setError('Inserisci il testo della circolare o carica un allegato.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setExtractedData(null);
    setSendToSheetError(null);
    setSendToSheetSuccess(false);

    try {
      let textToProcess = circularText;
      let attachmentPart: Part | undefined = undefined;

      if (attachment) {
        if (attachment.type === 'application/pdf') {
          const pdfText = await extractTextFromPdf(attachment);
          textToProcess = circularText 
            ? `${circularText}\n\n--- Contenuto estratto dal PDF ---\n${pdfText}`
            : pdfText;
        } else if (attachment.type.startsWith('image/')) {
          attachmentPart = await fileToGenerativePart(attachment);
        } else {
          throw new Error(`Tipo di file non supportato: ${attachment.type}. Si prega di caricare un'immagine o un PDF.`);
        }
      }

      if (!textToProcess.trim() && !attachmentPart) {
        setError('Nessun contenuto da analizzare. Inserisci del testo o carica un file valido.');
        setIsLoading(false);
        return;
      }
      
      const data = await extractCircularData(textToProcess, circularLink, attachmentPart);
      setExtractedData(data);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Si è verificato un errore durante l\'analisi della circolare. Riprova.');
    } finally {
      setIsLoading(false);
    }
  }, [circularText, circularLink, attachment]);

  const handleSendToSheet = useCallback(async () => {
    if (!googleClientId.trim()) {
        setSendToSheetError("Il Client ID di Google è obbligatorio per inviare dati a Google Sheets.");
        return;
    }
    if (!sheetUrl.trim() || !sheetName.trim()) {
        setSendToSheetError("L'URL del foglio Google e il nome del foglio sono obbligatori.");
        return;
    }
    if (!extractedData) {
        setSendToSheetError("Nessun dato estratto da inviare.");
        return;
    }

    const spreadsheetIdMatch = sheetUrl.match(/\/d\/(.*?)\//);
    if (!spreadsheetIdMatch || !spreadsheetIdMatch[1]) {
        setSendToSheetError("URL del foglio Google non valido. Assicurati che contenga '/d/SPREADSHEET_ID/'.");
        return;
    }
    const spreadsheetId = spreadsheetIdMatch[1];
    
    setIsSendingToSheet(true);
    setSendToSheetError(null);
    setSendToSheetSuccess(false);

    try {
        await sendToGoogleSheet(
            googleClientId,
            spreadsheetId,
            sheetName,
            extractedData,
            circularLink
        );
        setSendToSheetSuccess(true);
    } catch (err: any) {
        setSendToSheetError(err.message || "Si è verificato un errore sconosciuto durante l'invio a Google Sheets.");
    } finally {
        setIsSendingToSheet(false);
    }
  }, [googleClientId, sheetUrl, sheetName, extractedData, circularLink]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-center text-slate-600 mb-8">
            Questo strumento automatizza l'estrazione e la sintesi delle informazioni dalle circolari scolastiche. Incolla il testo della circolare, fornisci un link (opzionale) e ottieni un riepilogo strutturato pronto da copiare o inviare al tuo foglio di calcolo.
          </p>

          <div className="bg-white p-6 sm:p-8 rounded-xl shadow-md border border-slate-200">
            <div className="mb-6 pb-6 border-b border-slate-200">
              <div>
                <label htmlFor="google-client-id" className="block text-sm font-medium text-slate-700 mb-1">
                  Il tuo Client ID Google
                </label>
                <input
                  id="google-client-id"
                  type="password"
                  value={googleClientId}
                  onChange={(e) => setGoogleClientId(e.target.value)}
                  placeholder="Inserisci il tuo Client ID..."
                  className="w-full px-3 py-2 text-slate-800 bg-slate-50 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                  aria-required="true"
                />
                <p className="mt-2 text-xs text-slate-500">
                  Necessario per Google Sheets. <a href="https://developers.google.com/workspace/guides/create-credentials#oauth-client-id" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">Come ottenerlo.</a>
                </p>
              </div>
            </div>
            <CircularForm
              circularText={circularText}
              setCircularText={setCircularText}
              circularLink={circularLink}
              setCircularLink={setCircularLink}
              attachment={attachment}
              setAttachment={setAttachment}
              onSubmit={handleSubmit}
              isLoading={isLoading}
            />
          </div>

          <AboutSection />

          {isLoading && <Loader />}

          {error && (
            <div className="mt-6 bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md" role="alert">
              <p className="font-bold">Errore</p>
              <p>{error}</p>
            </div>
          )}

          {extractedData && (
            <ResultsDisplay
              data={extractedData}
              link={circularLink}
              sheetUrl={sheetUrl}
              setSheetUrl={setSheetUrl}
              sheetName={sheetName}
              setSheetName={setSheetName}
              onSendToSheet={handleSendToSheet}
              isSending={isSendingToSheet}
              sendError={sendToSheetError}
              sendSuccess={sendToSheetSuccess}
            />
          )}

          <PlanSection />
        </div>
      </main>
      <footer className="text-center py-6 text-sm text-slate-500">
        <p>Powered by Gemini API & Google Sheets API</p>
      </footer>
    </div>
  );
};

export default App;