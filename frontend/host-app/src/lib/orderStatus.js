export const STATUS_STEPS = [
  'Order Placed',
  'Preparing',
  'Ready',
  'Out for Delivery',
  'Delivered',
]

const STATUS_ALIASES = {
  Placed: 'Order Placed',
  'Order Placed': 'Order Placed',
  Preparing: 'Preparing',
  Ready: 'Ready',
  'Out for Delivery': 'Out for Delivery',
  Delivered: 'Delivered',
}

export function normalizeStatus(status) {
  if (!status) return 'Order Placed'
  return STATUS_ALIASES[status] || status
}

export function statusStepIndex(status) {
  const normalized = normalizeStatus(status)
  const idx = STATUS_STEPS.indexOf(normalized)
  return idx >= 0 ? idx : 0
}
