import React, { useState } from 'react';
import type { ExtractedCircularData } from '../types';

interface ResultsDisplayProps {
  data: ExtractedCircularData;
  link: string;
  sheetUrl: string;
  setSheetUrl: (url: string) => void;
  sheetName: string;
  setSheetName: (name: string) => void;
  onSendToSheet: () => void;
  isSending: boolean;
  sendError: string | null;
  sendSuccess: boolean;
}


const ClipboardIcon = ({ copied }: { copied: boolean }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2 transition-transform duration-300">
        {copied ? (
            <path d="M20 6 9 17l-5-5" stroke="#10B981"/>
        ) : (
            <>
                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </>
        )}
    </svg>
);


const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ 
    data, 
    link,
    sheetUrl,
    setSheetUrl,
    sheetName,
    setSheetName,
    onSendToSheet,
    isSending,
    sendError,
    sendSuccess,
 }) => {
    const [copied, setCopied] = useState(false);

    const handleCopyToClipboard = () => {
        const rowData = [
            data.date,
            data.title,
            data.summary.replace(/\n/g, ' '),
            data.keywords.join(', '),
            data.actionRequired ? 'SÌ' : 'NO',
            link
        ].join('\t');

        navigator.clipboard.writeText(rowData).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        });
    };

  return (
    <div className="mt-8 animate-fade-in">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-slate-800">Risultati Estratti</h2>
            <button
                onClick={handleCopyToClipboard}
                className={`inline-flex items-center justify-center px-4 py-2 border text-sm font-medium rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors duration-300 ${
                    copied
                        ? 'bg-green-100 text-green-700 border-green-300 hover:bg-green-200 focus:ring-green-500'
                        : 'bg-white text-indigo-700 border-indigo-300 hover:bg-indigo-50 focus:ring-indigo-500'
                }`}
            >
                <ClipboardIcon copied={copied} />
                {copied ? 'Copiato!' : 'Copia per Foglio Google'}
            </button>
        </div>
      
      <div className="bg-white border border-slate-200 shadow-md rounded-xl p-6 space-y-5">
        <div>
          <h3 className="text-lg font-semibold text-indigo-700">{data.title}</h3>
          <p className="text-sm text-slate-500">Data: {new Date(data.date).toLocaleDateString('it-IT', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        <div className="border-t border-slate-200 pt-4">
            <h4 className="text-sm font-medium text-slate-500 mb-1">Sintesi</h4>
            <p className="text-slate-700">{data.summary}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-200">
            <div>
                <h4 className="text-sm font-medium text-slate-500 mb-2">Parole Chiave</h4>
                <div className="flex flex-wrap gap-2">
                {data.keywords.map((keyword, index) => (
                    <span key={index} className="px-3 py-1 text-xs font-medium text-indigo-800 bg-indigo-100 rounded-full">
                    {keyword}
                    </span>
                ))}
                </div>
            </div>
            <div>
                <h4 className="text-sm font-medium text-slate-500 mb-2">Azione Richiesta?</h4>
                <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                    data.actionRequired 
                    ? 'bg-red-100 text-red-800' 
                    : 'bg-green-100 text-green-800'
                }`}>
                    {data.actionRequired ? 'SÌ' : 'NO'}
                </span>
            </div>
        </div>
        {link && (
            <div className="pt-4 border-t border-slate-200">
                <h4 className="text-sm font-medium text-slate-500 mb-1">Link di Riferimento</h4>
                <a href={link} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 break-all underline transition-colors">
                    {link}
                </a>
            </div>
        )}
      </div>

       <div className="mt-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">Invia a Google Sheets</h2>
            <div className="bg-white border border-slate-200 shadow-md rounded-xl p-6 space-y-4">
                <p className="text-sm text-slate-600">
                    Invia direttamente i dati estratti come una nuova riga nel tuo foglio di calcolo.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="sheet-url" className="block text-sm font-medium text-slate-700 mb-1">
                            URL Foglio Google
                        </label>
                        <input
                            id="sheet-url"
                            type="url"
                            value={sheetUrl}
                            onChange={(e) => setSheetUrl(e.target.value)}
                            placeholder="https://docs.google.com/spreadsheets/d/..."
                            className="w-full px-3 py-2 text-slate-800 bg-slate-50 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            disabled={isSending}
                            aria-required="true"
                        />
                    </div>
                    <div>
                        <label htmlFor="sheet-name" className="block text-sm font-medium text-slate-700 mb-1">
                            Nome del Foglio
                        </label>
                        <input
                            id="sheet-name"
                            type="text"
                            value={sheetName}
                            onChange={(e) => setSheetName(e.target.value)}
                            placeholder="Es: Circolari"
                            className="w-full px-3 py-2 text-slate-800 bg-slate-50 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
                            disabled={isSending}
                            aria-required="true"
                        />
                    </div>
                </div>
                <div className="flex flex-col items-end pt-2">
                    <button
                      onClick={onSendToSheet}
                      disabled={isSending}
                      className="inline-flex items-center justify-center px-5 py-2.5 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-green-300 disabled:cursor-not-allowed transition-colors"
                    >
                      {isSending ? 'Invio in corso...' : 'Invia Dati'}
                    </button>
                    {sendError && (
                        <p className="text-red-600 text-sm mt-2 text-right" role="alert">{sendError}</p>
                    )}
                    {sendSuccess && (
                        <p className="text-green-600 text-sm mt-2 text-right" role="status">Dati inviati con successo!</p>
                    )}
                </div>
            </div>
        </div>
    </div>
  );
};

export default ResultsDisplay;