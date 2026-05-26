export interface SmtpData {
    _id: string
    host: string
    port: number
    secure: boolean
    username: string
    password: string
    fromEmail: string
    fromName: string
    isActive: boolean
    updatedBy: string
    createdAt: string
    updatedAt: string
}

export interface SmtpFormValues {
    host: string
    port: number
    secure: boolean
    username: string
    password: string
    fromEmail: string
    fromName: string
}

export interface GetSmtpResponse {
    status: string
    data: SmtpData
}

export interface UpdateSmtpResponse {
    status: string
    message: string
    data: SmtpData
}

export interface TestSmtpPayload {
    testEmail: string
}

export interface TestSmtpResponse {
    status: string
    message: string
}