import { getOrder } from "../services/apiRestaurant";

export const orderLoader = async ({ params }) => await getOrder(params.orderId);
