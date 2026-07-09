const PROXY_STATUS = {
  UNCHECKED: 'unchecked',
  WORKING: 'working',
  FAILED: 'failed',
} as const

type ProxyStatus = typeof PROXY_STATUS[keyof typeof PROXY_STATUS]

export { PROXY_STATUS }
export type { ProxyStatus }