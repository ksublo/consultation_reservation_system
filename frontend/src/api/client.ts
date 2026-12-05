import type {
  ApiError,
  ConsultationSlot,
  Notification,
  Reservation,
  Session,
  Teacher,
  UserRole,
} from '../types/api'
import type { Language } from '../i18n'
const API_ROOT = `${import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''}/api`
let apiLanguage: Language = sessionStorage.getItem('language') === 'en' ? 'en' : 'cs'
const apiMessages: Record<string, Record<Language, string>> = {
  'Server vrátil neplatnou odpověď.': {
    cs: 'Server vrátil neplatnou odpověď.',
    en: 'The server returned an invalid response.',
  },
  'Service temporarily unavailable.': {
    cs: 'Služba je dočasně nedostupná. Zkuste to prosím znovu.',
    en: 'The service is temporarily unavailable. Please try again.',
  },
  'Passkeys require a supported browser on HTTPS or localhost.': {
    cs: 'Pro passkey použijte podporovaný prohlížeč a zabezpečené připojení HTTPS nebo localhost.',
    en: 'Passkeys require a supported browser on HTTPS or localhost.',
  },
  'Passkey login was cancelled.': {
    cs: 'Přihlášení pomocí passkey bylo zrušeno.',
    en: 'Passkey sign-in was cancelled.',
  },
  'Passkey setup was cancelled.': {
    cs: 'Nastavení passkey bylo zrušeno.',
    en: 'Passkey setup was cancelled.',
  },
  'Authentication is required.': {
    cs: 'Pro tuto akci se musíte přihlásit.',
    en: 'You must sign in to perform this action.',
  },
  'Zkuste přihlášení za chvíli znovu.': {
    cs: 'Zkuste přihlášení za chvíli znovu.',
    en: 'Too many sign-in attempts. Please try again shortly.',
  },
  'Login nesmí být delší než 7 znaků.': {
    cs: 'Login nesmí být delší než 7 znaků.',
    en: 'Login cannot be longer than 7 characters.',
  },
  'Login musí mít formát ABC1234.': {
    cs: 'Login musí mít formát ABC1234.',
    en: 'Login must use the ABC1234 format.',
  },
  'Neplatný login nebo heslo.': {
    cs: 'Neplatný login nebo heslo.',
    en: 'Invalid login or password.',
  },
  'Neplatný login nebo ověření passkey.': {
    cs: 'Neplatný login nebo ověření passkey.',
    en: 'The login or passkey could not be verified.',
  },
  'Přihlaste se pomocí passkey.': {
    cs: 'Přihlaste se pomocí passkey.',
    en: 'Sign in with a passkey.',
  },
  'Tento účet už passkey má. Přihlaste se jí.': {
    cs: 'Tento účet už passkey má. Přihlaste se jí.',
    en: 'This account already has a passkey. Sign in with it.',
  },
  'Nejdřív si pro účet založte passkey.': {
    cs: 'Nejdřív si pro účet založte passkey.',
    en: 'Set up a passkey for this account first.',
  },
  'Registraci passkey se nepodařilo ověřit.': {
    cs: 'Registraci passkey se nepodařilo ověřit.',
    en: 'The passkey registration could not be verified.',
  },
  'Platnost ověření vypršela. Zkuste to znovu.': {
    cs: 'Platnost ověření vypršela. Zkuste to znovu.',
    en: 'The verification expired. Please try again.',
  },
  'Tento účet nemá zvolenou roli.': {
    cs: 'Tento účet nemá zvolenou roli.',
    en: 'This account does not have the selected role.',
  },
  'User not found.': { cs: 'Uživatel nebyl nalezen.', en: 'User not found.' },
  'Slot not found.': { cs: 'Termín nebyl nalezen.', en: 'Slot not found.' },
  'Reservation not found.': { cs: 'Rezervace nebyla nalezena.', en: 'Reservation not found.' },
  'Slot end must be after its start.': {
    cs: 'Konec termínu musí být po jeho začátku.',
    en: 'Slot end must be after its start.',
  },
  'A slot must start in the future.': {
    cs: 'Termín musí začínat v budoucnosti.',
    en: 'A slot must start in the future.',
  },
  'Only a teacher can create slots.': {
    cs: 'Termíny může vytvářet pouze pedagog.',
    en: 'Only a teacher can create slots.',
  },
  'Teachers can create slots only for themselves.': {
    cs: 'Pedagog může vytvářet termíny pouze pod vlastním účtem.',
    en: 'Teachers can create slots only for themselves.',
  },
  'This slot overlaps another active slot of the teacher.': {
    cs: 'Tento termín se překrývá s jiným aktivním termínem pedagoga.',
    en: 'This slot overlaps another active slot of the teacher.',
  },
  'Only the slot owner can cancel it.': {
    cs: 'Termín může zrušit pouze jeho vlastník.',
    en: 'Only the slot owner can cancel it.',
  },
  'An occupied slot cannot be cancelled.': {
    cs: 'Obsazený termín nelze zrušit.',
    en: 'An occupied slot cannot be cancelled.',
  },
  'Consultation duration must be 15, 30, 45, 60, or 90 minutes.': {
    cs: 'Délka konzultace musí být 15, 30, 45, 60 nebo 90 minut.',
    en: 'Consultation duration must be 15, 30, 45, 60, or 90 minutes.',
  },
  'Consultations can be created only Monday to Friday.': {
    cs: 'Konzultace lze vytvářet pouze od pondělí do pátku.',
    en: 'Consultations can be created only Monday to Friday.',
  },
  'Consultations must be within working hours 07:15-19:15.': {
    cs: 'Konzultace musí být v pracovní době 07:15-19:15.',
    en: 'Consultations must be within working hours 07:15-19:15.',
  },
  'Only a student can create a reservation.': {
    cs: 'Rezervaci může vytvořit pouze student.',
    en: 'Only a student can create a reservation.',
  },
  'Reservation request is required.': {
    cs: 'Vyplňte údaje žádosti o rezervaci.',
    en: 'Reservation request details are required.',
  },
  'This slot is not available.': {
    cs: 'Tento termín není dostupný.',
    en: 'This slot is not available.',
  },
  'This consultation mode is not available for the slot.': {
    cs: 'Tento způsob konzultace není pro zvolený termín dostupný.',
    en: 'This consultation mode is not available for the selected slot.',
  },
  'A slot must allow online or in-person consultations.': {
    cs: 'Termín musí povolovat online nebo osobní konzultaci.',
    en: 'A slot must allow online or in-person consultations.',
  },
  'Reservations must be created more than 3 hours before the consultation starts.': {
    cs: 'Rezervaci lze vytvořit pouze více než 3 hodiny před začátkem konzultace.',
    en: 'Reservations must be created more than 3 hours before the consultation starts.',
  },
  'This slot is already reserved.': {
    cs: 'Tento termín je již rezervovaný.',
    en: 'This slot is already reserved.',
  },
  'A student can have at most 5 pending reservations.': {
    cs: 'Student může mít nejvýše 5 rezervací čekajících na schválení.',
    en: 'A student can have at most 5 pending reservations.',
  },
  'The student already has an overlapping reservation.': {
    cs: 'Student už má překrývající se rezervaci.',
    en: 'The student already has an overlapping reservation.',
  },
  'This slot was just reserved by another student.': {
    cs: 'Tento termín právě rezervoval jiný student.',
    en: 'This slot was just reserved by another student.',
  },
  "Only the slot's teacher can approve it.": {
    cs: 'Rezervaci může schválit pouze pedagog daného termínu.',
    en: "Only the slot's teacher can approve it.",
  },
  'Only a teacher can approve a reservation.': {
    cs: 'Rezervaci může schválit pouze pedagog.',
    en: 'Only a teacher can approve a reservation.',
  },
  'Reservation ID and request are required.': {
    cs: 'Chybí identifikátor rezervace nebo údaje žádosti.',
    en: 'The reservation ID and request details are required.',
  },
  'The reservation was automatically cancelled because it was not approved in time.': {
    cs: 'Žádost byla automaticky stornována, protože ji pedagog včas neschválil.',
    en: 'The request was automatically cancelled because the teacher did not approve it in time.',
  },
  'Only a pending reservation can be approved.': {
    cs: 'Schválit lze pouze rezervaci čekající na schválení.',
    en: 'Only a pending reservation can be approved.',
  },
  "Only the student or the slot's teacher can cancel it.": {
    cs: 'Rezervaci může zrušit pouze student nebo pedagog daného termínu.',
    en: "Only the student or the slot's teacher can cancel it.",
  },
  'Cancellation request is required.': {
    cs: 'Vyplňte údaje žádosti o zrušení.',
    en: 'Cancellation request details are required.',
  },
  'Reservation is already cancelled.': {
    cs: 'Rezervace je již stornovaná.',
    en: 'Reservation is already cancelled.',
  },
  'Reservations cannot be cancelled 3 hours or less before the consultation starts.': {
    cs: 'Rezervaci nelze zrušit 3 hodiny nebo méně před začátkem konzultace.',
    en: 'Reservations cannot be cancelled 3 hours or less before the consultation starts.',
  },
  'Cancelling a confirmed reservation requires a reason.': {
    cs: 'Zrušení schválené rezervace vyžaduje důvod.',
    en: 'Cancelling a confirmed reservation requires a reason.',
  },
}
const genericApiError: Record<Language, string> = {
  cs: 'Operaci se nepodařilo dokončit. Zkuste to prosím znovu.',
  en: 'The operation could not be completed. Please try again.',
}

function translateApiMessage(message: string): string {
  return apiMessages[message]?.[apiLanguage] ?? genericApiError[apiLanguage]
}

async function apiFetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response> {
  try {
    return await fetch(input, init)
  } catch {
    throw new Error(
      apiLanguage === 'cs'
        ? 'Server není dostupný. Zkontrolujte připojení a zkuste to znovu.'
        : 'The server could not be reached. Check your connection and try again.',
    )
  }
}
async function readJson<T>(response: Response): Promise<T> {
  const raw = await response.text()
  let body: T | ApiError | undefined
  if (raw) {
    try {
      body = JSON.parse(raw) as T | ApiError
    } catch {
      throw new Error(translateApiMessage('Server vrátil neplatnou odpověď.'))
    }
  }
  if (!response.ok) {
    const message = (body as ApiError | undefined)?.message
    throw new Error(
      message
        ? translateApiMessage(message)
        : `${genericApiError[apiLanguage]} (${response.status}).`,
    )
  }
  return body as T
}
const authorization = (token: string): HeadersInit => ({ Authorization: `Bearer ${token}` })

interface PasskeyCeremonyOptions {
  flowId: string
  options: Record<string, unknown>
}

function decodeBase64Url(value: string): ArrayBuffer {
  const padded =
    value.replace(/-/g, '+').replace(/_/g, '/') + '='.repeat((4 - (value.length % 4)) % 4)
  const binary = atob(padded)
  return Uint8Array.from(binary, (character) => character.charCodeAt(0)).buffer
}

function encodeBase64Url(value: ArrayBuffer): string {
  const bytes = new Uint8Array(value)
  let binary = ''
  bytes.forEach((byte) => (binary += String.fromCharCode(byte)))
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '')
}

function credentialToJson(credential: PublicKeyCredential) {
  const response = credential.response
  const common = {
    id: credential.id,
    rawId: encodeBase64Url(credential.rawId),
    type: credential.type,
    authenticatorAttachment: credential.authenticatorAttachment,
    clientExtensionResults: credential.getClientExtensionResults(),
  }
  if (response instanceof AuthenticatorAttestationResponse) {
    return {
      ...common,
      response: {
        attestationObject: encodeBase64Url(response.attestationObject),
        clientDataJSON: encodeBase64Url(response.clientDataJSON),
        transports: response.getTransports?.(),
      },
    }
  }
  const assertion = response as AuthenticatorAssertionResponse
  return {
    ...common,
    response: {
      authenticatorData: encodeBase64Url(assertion.authenticatorData),
      clientDataJSON: encodeBase64Url(assertion.clientDataJSON),
      signature: encodeBase64Url(assertion.signature),
      userHandle: assertion.userHandle ? encodeBase64Url(assertion.userHandle) : null,
    },
  }
}

function requireWebAuthn(): CredentialsContainer {
  if (!window.isSecureContext || !navigator.credentials || !window.PublicKeyCredential) {
    throw new Error(
      translateApiMessage('Passkeys require a supported browser on HTTPS or localhost.'),
    )
  }
  return navigator.credentials
}

async function loginWithPasskey(login: string, role: UserRole): Promise<Session> {
  const credentials = requireWebAuthn()
  const ceremony = await readJson<PasskeyCeremonyOptions>(
    await apiFetch(`${API_ROOT}/auth/passkey/login/options`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login, role }),
    }),
  )
  const options = ceremony.options
  const allowCredentials = (
    options.allowCredentials as Array<Record<string, unknown>> | undefined
  )?.map((item) => ({ ...item, id: decodeBase64Url(item.id as string) }))
  const publicKey = {
    ...options,
    challenge: decodeBase64Url(options.challenge as string),
    allowCredentials,
  } as PublicKeyCredentialRequestOptions
  const credential = await credentials.get({ publicKey })
  if (!(credential instanceof PublicKeyCredential))
    throw new Error(translateApiMessage('Passkey login was cancelled.'))
  return readJson<Session>(
    await apiFetch(`${API_ROOT}/auth/passkey/login/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ flowId: ceremony.flowId, credential: credentialToJson(credential) }),
    }),
  )
}

async function loginWithPassword(
  login: string,
  password: string,
  role: UserRole,
): Promise<Session> {
  return readJson<Session>(
    await apiFetch(`${API_ROOT}/auth/password/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login, password, role }),
    }),
  )
}

async function registerPasskey(login: string, password: string, role: UserRole): Promise<Session> {
  const credentials = requireWebAuthn()
  const ceremony = await readJson<PasskeyCeremonyOptions>(
    await apiFetch(`${API_ROOT}/auth/passkey/register/options`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ login, password, role }),
    }),
  )
  const options = ceremony.options
  const user = options.user as Record<string, unknown>
  const excludeCredentials = (
    options.excludeCredentials as Array<Record<string, unknown>> | undefined
  )?.map((item) => ({ ...item, id: decodeBase64Url(item.id as string) }))
  const publicKey = {
    ...options,
    challenge: decodeBase64Url(options.challenge as string),
    user: { ...user, id: decodeBase64Url(user.id as string) },
    excludeCredentials,
  } as PublicKeyCredentialCreationOptions
  const credential = await credentials.create({ publicKey })
  if (!(credential instanceof PublicKeyCredential))
    throw new Error(translateApiMessage('Passkey setup was cancelled.'))
  return readJson<Session>(
    await apiFetch(`${API_ROOT}/auth/passkey/register/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        flowId: ceremony.flowId,
        label: 'This device',
        credential: credentialToJson(credential),
      }),
    }),
  )
}

export const api = {
  setLanguage: (language: Language): void => {
    apiLanguage = language
  },
  loginWithPasskey,
  loginWithPassword,
  registerPasskey,
  logout: async (token: string): Promise<void> => {
    await apiFetch(`${API_ROOT}/auth/logout`, { method: 'POST', headers: authorization(token) })
  },
  getSlots: async (token: string): Promise<ConsultationSlot[]> =>
    readJson<ConsultationSlot[]>(
      await apiFetch(`${API_ROOT}/slots`, { headers: authorization(token) }),
    ),
  getTeachers: async (token: string): Promise<Teacher[]> =>
    readJson<Teacher[]>(
      await apiFetch(`${API_ROOT}/users/teachers`, { headers: authorization(token) }),
    ),
  getTeacherSlots: async (token: string, teacherId: string): Promise<ConsultationSlot[]> =>
    readJson<ConsultationSlot[]>(
      await apiFetch(`${API_ROOT}/slots/mine?teacherId=${teacherId}`, {
        headers: authorization(token),
      }),
    ),
  createSlot: async (
    token: string,
    teacherId: string,
    startsAt: string,
    endsAt: string,
    onlineAvailable: boolean,
    offlineAvailable: boolean,
  ): Promise<ConsultationSlot> =>
    readJson<ConsultationSlot>(
      await apiFetch(`${API_ROOT}/slots`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authorization(token) },
        body: JSON.stringify({ teacherId, startsAt, endsAt, onlineAvailable, offlineAvailable }),
      }),
    ),
  cancelSlot: async (token: string, slotId: string): Promise<void> => {
    await readJson<void>(
      await apiFetch(`${API_ROOT}/slots/${slotId}/cancel`, {
        method: 'POST',
        headers: authorization(token),
      }),
    )
  },
  cancelSlotWithReservation: async (token: string, slotId: string, note: string): Promise<void> => {
    await readJson<void>(
      await apiFetch(`${API_ROOT}/slots/${slotId}/cancel-with-reservation`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authorization(token) },
        body: JSON.stringify({ note }),
      }),
    )
  },
  getReservations: async (token: string, userId: string): Promise<Reservation[]> =>
    readJson<Reservation[]>(
      await apiFetch(`${API_ROOT}/reservations?userId=${userId}`, {
        headers: authorization(token),
      }),
    ),
  getNotifications: async (token: string): Promise<Notification[]> =>
    readJson<Notification[]>(
      await apiFetch(`${API_ROOT}/notifications`, { headers: authorization(token) }),
    ),
  markNotificationRead: async (token: string, notificationId: string): Promise<void> => {
    await readJson<void>(
      await apiFetch(`${API_ROOT}/notifications/${notificationId}/read`, {
        method: 'POST',
        headers: authorization(token),
      }),
    )
  },
  approveReservation: async (token: string, id: string): Promise<void> => {
    await readJson<void>(
      await apiFetch(`${API_ROOT}/reservations/${id}/approve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authorization(token) },
        body: JSON.stringify({}),
      }),
    )
  },
  cancelReservation: async (
    token: string,
    id: string,
    note = 'Cancelled by user.',
  ): Promise<void> => {
    await readJson<void>(
      await apiFetch(`${API_ROOT}/reservations/${id}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authorization(token) },
        body: JSON.stringify({ note }),
      }),
    )
  },
  reserve: async (
    token: string,
    payload: {
      slotId: string
      reasonTitle: string
      reasonDescription: string
      consultationMode: 'ONLINE' | 'OFFLINE'
    },
  ): Promise<void> => {
    await readJson<void>(
      await apiFetch(`${API_ROOT}/reservations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...authorization(token) },
        body: JSON.stringify(payload),
      }),
    )
  },
}
