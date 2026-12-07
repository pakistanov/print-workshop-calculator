type DeliveryMethod = "pickup" | "courier"

interface Order {
  title: string
  unitPrice: number
  quantity: number
  deliveryMethod: DeliveryMethod
  urgent: boolean
}
