import type { CreateOrderDto, HttpRequest, HttpResponse, OrderDto } from "../types/order";
import { insertOrderRow } from "../repositories/orderRepository";

export async function postOrder(
  req: HttpRequest<CreateOrderDto>
): Promise<HttpResponse<OrderDto>> {
  if (req.body.items.length === 0) {
    throw "empty_order_items";
  }

  const created = await insertOrderRow(req.body, { signal: req.signal });
  return { status: 201, data: created };
}
