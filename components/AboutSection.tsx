import React, { useState } from 'react';

const ChevronDownIcon = ({ className }: { className?: string }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m6 9 6 6 6-6"/>
    </svg>
);

const InfoIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-3 text-indigo-500">
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="16" x2="12" y2="12"></line>
        <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>
);


export const AboutSection: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="my-8 bg-white rounded-xl shadow-md border border-slate-200">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center p-4 sm:p-5 text-left focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 rounded-xl"
                aria-expanded={isOpen}
                aria-controls="about-section-content"
            >
                <div className="flex items-center">
                    <InfoIcon />
                    <h2 className="text-xl font-bold text-slate-800">
                        Informazioni sull'applicazione
                    </h2>
                </div>
                <ChevronDownIcon className={`transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <div
                id="about-section-content"
                className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[1000px]' : 'max-h-0'}`}
            >
                <div className="px-6 pb-6 pt-2 text-slate-600 space-y-4">
                    <section>
                        <h3 className="font-semibold text-slate-700 mb-1">Scopo dell'Applicazione</h3>
                        <p>
                            L'Automazione Circolari Scolastiche è progettata per aiutare genitori e studenti a gestire il flusso di comunicazioni dalla scuola. Invece di leggere lunghe circolari per trovare le informazioni importanti, questa applicazione estrae e sintetizza automaticamente i punti chiave, rendendo tutto più semplice e veloce.
                        </p>
                    </section>
                    <section>
                        <h3 className="font-semibold text-slate-700 mb-1">Come Funziona l'Intelligenza Artificiale</h3>
                        <p>
                            Lo strumento utilizza il modello linguistico avanzato Gemini di Google. Quando incolli il testo di una circolare, l'applicazione lo invia a Gemini con istruzioni specifiche per identificare e estrarre:
                        </p>
                        <ul className="list-disc list-inside pl-4 mt-2 space-y-1">
                            <li>La data di emissione</li>
                            <li>Un titolo breve e significativo</li>
                            <li>Una sintesi chiara del contenuto</li>
                            <li>Parole chiave per una rapida categorizzazione</li>
                            <li>Se è richiesta un'azione specifica (es. firma, pagamento)</li>
                        </ul>
                        <p className="mt-2">
                            Questo processo trasforma un testo non strutturato in dati organizzati e pronti per essere archiviati.
                        </p>
                    </section>
                    <section>
                        <h3 className="font-semibold text-slate-700 mb-1">Limiti e Privacy</h3>
                        <p>
                            È importante conoscere i limiti di questa tecnologia. L'applicazione funziona solo con testo copiato e incollato; non può leggere file PDF, immagini o documenti scansionati. Inoltre, come ogni IA, i risultati potrebbero contenere imprecisioni. Verifica sempre le informazioni critiche con la fonte originale.
                        </p>
                        <p className="font-bold mt-2">
                            La tua privacy è fondamentale: nessuna delle informazioni inserite (testo delle circolari, link, Client ID di Google) viene salvata o memorizzata sui nostri server. Ogni analisi è una transazione isolata.
                        </p>
                    </section>
                </div>
            </div>
        </div>
    );
};