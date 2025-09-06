import React from 'react';

interface CircularFormProps {
  circularText: string;
  setCircularText: (text: string) => void;
  circularLink: string;
  setCircularLink: (link: string) => void;
  attachment: File | null;
  setAttachment: (file: File | null) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const MagicWandIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
        <path d="M15 4V2"/>
        <path d="M15 8V6"/>
        <path d="M10 9l-6 6 6 6"/>
        <path d="M20 9l-6 6 6 6"/>
        <path d="M15 16v-2"/>
        <path d="M15 22v-2"/>
        <path d="M18 4h2"/>
        <path d="M18 8h2"/>
        <path d="M18 16h2"/>
        <path d="M18 20h2"/>
        <path d="m4 16 2-2"/>
        <path d="m6 14 2 2"/>
        <path d="m18 10-2-2"/>
        <path d="m20 8-2 2"/>
    </svg>
);

const FileIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2">
        <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
    </svg>
);

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
);


const CircularForm: React.FC<CircularFormProps> = ({
  circularText,
  setCircularText,
  circularLink,
  setCircularLink,
  attachment,
  setAttachment,
  onSubmit,
  isLoading,
}) => {
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setAttachment(e.target.files[0]);
        }
    };

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="space-y-6">
      <div>
        <label htmlFor="circular-text" className="block text-sm font-medium text-slate-700 mb-1">
          1. Incolla il testo della circolare
        </label>
        <textarea
          id="circular-text"
          rows={8}
          value={circularText}
          onChange={(e) => setCircularText(e.target.value)}
          placeholder="Copia e incolla qui il contenuto, oppure lascia vuoto se usi un allegato..."
          className="w-full px-3 py-2 text-slate-800 bg-slate-50 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          disabled={isLoading}
        />
      </div>
      <div>
        <label htmlFor="circular-attachment" className="block text-sm font-medium text-slate-700 mb-1">
          2. Allega un file (Immagine o PDF)
        </label>
        {attachment ? (
             <div className="flex items-center justify-between p-2.5 bg-slate-100 border border-slate-300 rounded-md">
                <div className="flex items-center text-sm text-slate-700 font-medium truncate">
                    <FileIcon/>
                    <span className="truncate">{attachment.name}</span>
                </div>
                <button
                    type="button"
                    onClick={() => setAttachment(null)}
                    className="p-1 text-slate-500 hover:text-red-600 hover:bg-red-100 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500"
                    aria-label="Rimuovi file"
                    disabled={isLoading}
                >
                    <XIcon/>
                </button>
            </div>
        ) : (
            <label htmlFor="circular-attachment" className="relative flex items-center justify-center w-full p-4 border-2 border-slate-300 border-dashed rounded-md cursor-pointer hover:bg-slate-50 transition">
                <div className="text-center">
                    <FileIcon />
                    <p className="mt-1 text-sm text-slate-600">
                    <span className="font-semibold text-indigo-600">Seleziona un file</span> o trascinalo qui
                    </p>
                    <p className="text-xs text-slate-500">PNG, JPG, PDF, etc.</p>
                </div>
                <input id="circular-attachment" name="attachment" type="file" className="sr-only" onChange={handleFileChange} disabled={isLoading} accept="image/*,application/pdf"/>
            </label>
        )}
      </div>
      <div>
        <label htmlFor="circular-link" className="block text-sm font-medium text-slate-700 mb-1">
          3. Inserisci il link (Opzionale)
        </label>
        <input
          id="circular-link"
          type="url"
          value={circularLink}
          onChange={(e) => setCircularLink(e.target.value)}
          placeholder="https://scuola.esempio.it/circolari/n123"
          className="w-full px-3 py-2 text-slate-800 bg-slate-50 border border-slate-300 rounded-md shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition"
          disabled={isLoading}
        />
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-all duration-300"
        >
          {isLoading ? 'Analisi in corso...' : <> <MagicWandIcon /> Elabora Circolare</>}
        </button>
      </div>
    </form>
  );
};

export default CircularForm;