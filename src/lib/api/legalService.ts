import { apiClient } from '@/lib/api/apiClient';
import type {
  LegalDocumentResponse,
  LegalDocumentType,
  RulesResponse,
} from '@/types/api';

export const legalService = {
  /** Obtiene el documento legal vigente (TERMS o PRIVACY_NOTICE) */
  getCurrentDocument(type: LegalDocumentType): Promise<LegalDocumentResponse> {
    return apiClient<LegalDocumentResponse>(
      `/legal/documents/current?type=${encodeURIComponent(type)}`
    );
  },

  /** Obtiene un documento legal publicado por UUID */
  getDocumentById(documentId: string): Promise<LegalDocumentResponse> {
    return apiClient<LegalDocumentResponse>(
      `/legal/documents/${encodeURIComponent(documentId)}`
    );
  },

  /** Obtiene las reglas cerradas de niveles, energía y XP */
  getAppRules(): Promise<RulesResponse> {
    return apiClient<RulesResponse>('/app/rules');
  },
};
