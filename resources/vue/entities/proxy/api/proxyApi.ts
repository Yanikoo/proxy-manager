import type {
  CreateProxyPayload,
  Proxy,
  ProxyDTO,
  UpdateProxyPayload,
} from '../model/types'

import { http } from '@/shared/api/http'

const mapProxyDTO = (proxy: ProxyDTO): Proxy => ({
  id: proxy.id,
  host: proxy.host,
  port: proxy.port,
  username: proxy.username,
  password: proxy.password,
  status: proxy.status,
  checkedAt: proxy.checked_at,
  createdAt: proxy.created_at,
  updatedAt: proxy.updated_at,
})

const getProxies = async (): Promise<Array<Proxy>> => {
  const { data } = await http.get<Array<ProxyDTO>>('/proxies')

  return data.map(mapProxyDTO)
}

const createProxy = async (payload: CreateProxyPayload): Promise<Proxy> => {
  const { data } = await http.post<ProxyDTO>('/proxies', payload)

  return mapProxyDTO(data)
}

const updateProxy = async (
  id: number,
  payload: UpdateProxyPayload,
): Promise<Proxy> => {
  const { data } = await http.patch<ProxyDTO>(`/proxies/${id}`, payload)

  return mapProxyDTO(data)
}

const deleteProxy = async (id: number): Promise<void> => {
  await http.delete(`/proxies/${id}`)
}

const checkProxy = async (id: number): Promise<Proxy> => {
  const { data } = await http.post<ProxyDTO>(`/proxies/${id}/check`)

  return mapProxyDTO(data)
}

export {
  checkProxy,
  createProxy,
  deleteProxy,
  getProxies,
  updateProxy,
}