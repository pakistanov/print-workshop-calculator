type DeliveryMethod = "pickup" | "courier"

interface Order {
  title: string
  unitPrice: number
  quantity: number
  deliveryMethod: DeliveryMethod
  urgent: boolean
}

function calculateOrder(order: Order) {
  const subtotal = order.unitPrice * order.quantity
  const deliveryCost = order.deliveryMethod === "courier" ? 300 : 0
  const urgencyCost = order.urgent ? 500 : 0
  const total = subtotal + deliveryCost + urgencyCost

  return { subtotal, deliveryCost, urgencyCost, total }
}

function validateOrder(order: Order): string | null {
  if (order.title.trim().length === 0) {
    return "название не должно быть пустым"
  }

  if (!Number.isFinite(order.unitPrice) || order.unitPrice < 0) {
    return "цена должна быть неотрицательным конечным числом"
  }

  if (!Number.isInteger(order.quantity) || order.quantity <= 0) {
    return "количество должно быть целым числом больше 0"
  }

  return null
}

function printOrder(order: Order): void {
  const error = validateOrder(order)

  if (error !== null) {
    console.log(`Ошибка заказа «${order.title}»: ${error}`)
    return
  }

  const result = calculateOrder(order)
  console.log(
    `${order.title} | подытог: ${result.subtotal} | доставка: ${result.deliveryCost} | срочность: ${result.urgencyCost} | итого: ${result.total}`
  )
}

const orders: Order[] = [
  {
    title: "Набор стикеров",
    unitPrice: 250,
    quantity: 4,
    deliveryMethod: "pickup",
    urgent: false,
  },
  {
    title: "Футболка",
    unitPrice: 1200,
    quantity: 2,
    deliveryMethod: "courier",
    urgent: true,
  },
  {
    title: "Значок",
    unitPrice: 150,
    quantity: 0,
    deliveryMethod: "pickup",
    urgent: false,
  },
  {
    title: "Плакат",
    unitPrice: -100,
    quantity: 1,
    deliveryMethod: "courier",
    urgent: false,
  },
]

for (const order of orders) {
  printOrder(order)
}
