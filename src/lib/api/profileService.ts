import { apiClient } from '@/lib/api/apiClient';
import type {
  ArcoList,
  ArcoReceipt,
  ArcoRequestCreate,
  ChangePasswordRequest,
  ConsentList,
  ConsentStatus,
  DeletionReceipt,
  DeletionRequest,
  EnergyStatus,
  PrivacyRecordList,
  UpdateNameRequest,
  UserResponse,
  XpEventList,
} from '@/types/api';

export const profileService = {
  /** Obtiene los datos del estudiante autenticado */
  getMe(): Promise<UserResponse> {
    return apiClient<UserResponse>('/users/me');
  },

  /** Actualiza únicamente el nombre visible del estudiante */
  updateName(payload: UpdateNameRequest): Promise<UserResponse> {
    return apiClient<UserResponse>('/users/me', {
      method: 'PATCH',
      body: { name: payload.name },
    });
  },

  /** Cambia la contraseña actual (PUT según contrato oficial) */
  changePassword(payload: ChangePasswordRequest): Promise<void> {
    return apiClient<void>('/users/me/password', {
      method: 'PUT',
      body: {
        currentPassword: payload.currentPassword,
        newPassword: payload.newPassword,
      },
    });
  },

  /** Estado actual de energía y próxima recarga */
  getEnergy(): Promise<EnergyStatus> {
    return apiClient<EnergyStatus>('/users/me/energy');
  },

  /** Historial de eventos de XP ganados */
  getXpEvents(limit = 20): Promise<XpEventList> {
    return apiClient<XpEventList>(`/users/me/xp/events?limit=${limit}`);
  },

  /** Bitácora de registros de privacidad aceptados */
  getPrivacyRecords(limit = 20): Promise<PrivacyRecordList> {
    return apiClient<PrivacyRecordList>(`/users/me/privacy/records?limit=${limit}`);
  },

  /** Lista de consentimientos otorgados y opcionales */
  getConsents(): Promise<ConsentList> {
    return apiClient<ConsentList>('/users/me/consents');
  },

  /** Actualiza la decisión sobre un consentimiento opcional */
  updateConsent(purposeKey: string, granted: boolean): Promise<ConsentStatus> {
    return apiClient<ConsentStatus>(
      `/users/me/consents/${encodeURIComponent(purposeKey)}`,
      {
        method: 'PUT',
        body: { granted },
      }
    );
  },

  /** Registra una solicitud de derechos ARCO (202 Accepted) */
  createArcoRequest(
    payload: ArcoRequestCreate,
    idempotencyKey?: string
  ): Promise<ArcoReceipt> {
    return apiClient<ArcoReceipt>('/arco/requests', {
      method: 'POST',
      body: {
        right: payload.right,
        reasonCode: payload.reasonCode,
      },
      idempotencyKey: idempotencyKey ?? true,
    });
  },

  /** Lista de solicitudes ARCO realizadas por el usuario */
  getArcoRequests(limit = 20): Promise<ArcoList> {
    return apiClient<ArcoList>(`/arco/requests?limit=${limit}`);
  },

  /** Consulta el estado de una solicitud ARCO propia por su identificador */
  getArcoRequest(requestId: string): Promise<ArcoReceipt> {
    return apiClient<ArcoReceipt>(`/arco/requests/${encodeURIComponent(requestId)}`);
  },

  /** Solicita la eliminación de la cuenta (202 Accepted) */
  requestAccountDeletion(
    payload: DeletionRequest,
    idempotencyKey?: string
  ): Promise<DeletionReceipt> {
    return apiClient<DeletionReceipt>('/users/me/deletion-request', {
      method: 'POST',
      body: {
        currentPassword: payload.currentPassword,
        acknowledgedConsequences: payload.acknowledgedConsequences,
      },
      idempotencyKey: idempotencyKey ?? true,
    });
  },
};
