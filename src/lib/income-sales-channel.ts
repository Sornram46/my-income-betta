export const incomeSalesChannelLabels = {
  online: 'Online',
  store: 'หน้าร้าน',
} as const

export type IncomeSalesChannel = keyof typeof incomeSalesChannelLabels

export function isIncomeSalesChannel(value: unknown): value is IncomeSalesChannel {
  return typeof value === 'string' && Object.hasOwn(incomeSalesChannelLabels, value)
}
