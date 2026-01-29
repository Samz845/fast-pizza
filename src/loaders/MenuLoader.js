import { getMenu } from "../services/apiRestaurant";

export const menuLoader = async () => await getMenu();
