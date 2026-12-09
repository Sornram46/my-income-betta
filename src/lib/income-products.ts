export const incomeProductLabels = {
  betta: 'ปลากัด',
  jar: 'โหล',
  fish_food: 'อาหารปลา',
  other: 'อื่นๆ',
} as const

export type IncomeProductType = keyof typeof incomeProductLabels

export const maxIncomeQuantity = 2_147_483_647

export function isIncomeProductType(value: unknown): value is IncomeProductType {
  return typeof value === 'string' && Object.hasOwn(incomeProductLabels, value)
}
