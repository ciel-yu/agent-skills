import type { GetOrderDto, HttpRequest, HttpResponse, OrderDto } from "../types/order";
import { fetchOrderById } from "../services/orderService";

export async function handleGetOrder(
  req: HttpRequest<GetOrderDto>
): Promise<HttpResponse<OrderDto>> {
  const result = await fetchOrderById(req.body.orderId, { signal: req.signal });
  if (!result.ok) {
    return { status: 404, error: result.error };
  }

  return { status: 200, data: result.value };
}
