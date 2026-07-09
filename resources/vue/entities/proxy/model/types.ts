import type { ProxyStatus } from './constants'

interface ProxyDTO {
  id: number
  host: string
  port: number
  username: string | null
  password: string | null
  status: ProxyStatus
  checked_at: string | null
  created_at: string
  updated_at: string
}

interface Proxy {
  id: number
  host: string
  port: number
  username: string | null
  password: string | null
  status: ProxyStatus
  checkedAt: string | null
  createdAt: string
  updatedAt: string
}

interface CreateProxyPayload {
  host: string
  port: number
  username: string | null
  password: string | null
}

interface UpdateProxyPayload {
  host: string
  port: number
  username: string | null
  password: string | null
}

export type {
  CreateProxyPayload,
  Proxy,
  ProxyDTO,
  ProxyStatus,
  UpdateProxyPayload,
}