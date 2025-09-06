import { ExtractedCircularData } from '../types';

declare global {
    interface Window {
        gapi: any;
        google: any;
    }
}

let tokenClient: any = null;

const GAPI_SCOPES = 'https://www.googleapis.com/auth/spreadsheets';
const GAPI_DISCOVERY_DOCS = ["https://sheets.googleapis.com/$discovery/rest?version=v4"];

function loadGapiClient(): Promise<void> {
    return new Promise((resolve, reject) => {
        if (window.gapi && window.gapi.load) {
            window.gapi.load('client', {
                callback: resolve,
                onerror: reject,
                timeout: 5000,
                ontimeout: reject,
            });
        } else {
            reject(new Error("Google API script not loaded."));
        }
    });
}

async function initializeGapiClient(): Promise<void> {
    await window.gapi.client.init({
        discoveryDocs: GAPI_DISCOVERY_DOCS,
    });
}

function initializeGisClient(clientId: string): void {
    if (!window.google || !window.google.accounts) {
        throw new Error("Google Identity Services script not loaded.");
    }
    tokenClient = window.google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: GAPI_SCOPES,
        callback: '', 
    });
}

// FIX: Replaced google.accounts.oauth2.TokenResponse with `any` to resolve namespace error.
function requestAccessToken(): Promise<any> {
    return new Promise((resolve, reject) => {
        if (!tokenClient) {
            return reject(new Error("Token client not initialized."));
        }
        
        // FIX: Replaced google.accounts.oauth2.TokenResponse with `any` to resolve namespace error.
        tokenClient.callback = (resp: any) => {
            if (resp.error) {
                return reject(resp);
            }
            resolve(resp);
        };
        
        tokenClient.requestAccessToken({ prompt: 'consent' });
    });
}

export async function sendToGoogleSheet(
    clientId: string,
    spreadsheetId: string,
    sheetName: string,
    data: ExtractedCircularData,
    link: string
): Promise<void> {
    try {
        await loadGapiClient();
        await initializeGapiClient();
        initializeGisClient(clientId);
        
        const tokenResponse = await requestAccessToken();
        window.gapi.client.setToken({ access_token: tokenResponse.access_token });

        const rowData = [
            data.date,
            data.title,
            data.summary.replace(/\n/g, ' '),
            data.keywords.join(', '),
            data.actionRequired ? 'SÌ' : 'NO',
            link
        ];

        const response = await window.gapi.client.sheets.spreadsheets.values.append({
            spreadsheetId: spreadsheetId,
            range: sheetName,
            valueInputOption: 'USER_ENTERED',
            insertDataOption: 'INSERT_ROWS',
            resource: {
                values: [rowData],
            },
        });
        
        if (response.status !== 200) {
            throw new Error(`Google Sheets API responded with status ${response.status}`);
        }

    } catch (error: any) {
        console.error("Error sending data to Google Sheets:", error);

        if (error.error === 'popup_closed_by_user' || error.type === 'popup_closed') {
            throw new Error("Autenticazione annullata dall'utente.");
        }

        const gapiError = error.result?.error;
        if (gapiError) {
            switch (gapiError.status) {
                case 'PERMISSION_DENIED':
                    throw new Error("Permesso negato. Assicurati di aver concesso l'autorizzazione per modificare i fogli di calcolo e di avere accesso in scrittura al foglio specificato.");
                case 'NOT_FOUND':
                    throw new Error("Foglio di calcolo non trovato. Controlla che l'URL del foglio Google sia corretto e valido.");
                case 'INVALID_ARGUMENT':
                    throw new Error("Nome del foglio non valido. Controlla che il 'Nome del Foglio' esista esattamente come specificato nel tuo documento Google Sheets.");
                default:
                    if (gapiError.message) {
                        throw new Error(`Errore Google Sheets: ${gapiError.message}`);
                    }
            }
        }
        
        throw new Error("Impossibile inviare i dati. Controlla il Client ID, l'URL, il nome del foglio e le autorizzazioni concesse.");
    }
}