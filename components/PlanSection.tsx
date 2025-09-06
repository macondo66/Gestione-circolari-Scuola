
import React from 'react';

const CheckIcon = () => (
    <svg className="h-6 w-6 text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
    </svg>
);

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">{title}</h3>
        <div className="pl-4 border-l-2 border-indigo-200 space-y-2 text-slate-600">
            {children}
        </div>
    </div>
);

export const PlanSection: React.FC = () => {
    return (
        <div className="mt-16 bg-white p-6 sm:p-8 rounded-xl shadow-md border border-slate-200">
            <h2 className="text-2xl font-bold text-slate-800 mb-6 text-center">Piano Tecnico di Automazione</h2>
            
            <Section title="Tecnologie Consigliate">
                <p><strong className="font-semibold text-slate-700">Frontend:</strong> React con TypeScript e Tailwind CSS per un'interfaccia moderna e manutenibile.</p>
                <p><strong className="font-semibold text-slate-700">API di Intelligenza Artificiale:</strong> Google Gemini API per l'estrazione dati e la sintesi avanzata del testo.</p>
                <p><strong className="font-semibold text-slate-700">Piattaforma Dati:</strong> Google Sheets, per la sua accessibilità e facilità d'uso senza necessità di un database complesso.</p>
                <p><strong className="font-semibold text-slate-700">Automazione (Opzionale):</strong> Google Apps Script per future integrazioni dirette con Gmail e Google Sheets.</p>
            </Section>

            <Section title="Flusso di Lavoro Logico">
                <p>1. L'utente copia il testo della circolare da una email o da un portale web.</p>
                <p>2. Incolla il testo e il link sorgente (opzionale) nell'applicazione web.</p>
                <p>3. L'applicazione invia il testo alla Gemini API con istruzioni precise per l'estrazione (schema JSON).</p>
                <p>4. Gemini API restituisce i dati strutturati: Data, Titolo, Sintesi, Parole Chiave, Azione Richiesta.</p>
                <p>5. L'interfaccia mostra i risultati in un formato chiaro e leggibile.</p>
                <p>6. L'utente copia i dati formattati con un click e li incolla come una nuova riga nel suo foglio Google Sheets.</p>
            </Section>

            <Section title="Vincoli e Miglioramenti Futuri">
                <p><strong className="font-semibold text-slate-700">Sfide Attuali:</strong> L'automazione non può leggere direttamente da PDF o immagini. Richiede il copia-incolla manuale del testo.</p>
                <p><strong className="font-semibold text-slate-700">Miglioramento Futuro:</strong> Creazione di un Add-on per Gmail/Google Workspace che analizzi le email in arrivo automaticamente.</p>
                <p><strong className="font-semibold text-slate-700">Miglioramento Futuro:</strong> Implementazione di notifiche (via email o push) quando una circolare richiede un'azione urgente.</p>
                <p><strong className="font-semibold text-slate-700">Miglioramento Futuro:</strong> Aggiunta di filtri e funzionalità di ricerca direttamente nell'app per analizzare uno storico di circolari.</p>
            </Section>
        </div>
    );
};
