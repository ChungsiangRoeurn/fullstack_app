import type { Products } from "@prisma/client";
import { prismaClient } from "../index.ts";

export default class ProductRepo {
  static async getProducts(variables: Var) {
    const res = await prismaClient.products.findMany({
      take: variables.limit,
      skip: variables.offset,
    });
    return res;
  }
  static async getCounts() {
    const counts = await prismaClient.products.count();
    return counts;
  }
}
interface Var {
  offset: number;
  limit: number;
}
