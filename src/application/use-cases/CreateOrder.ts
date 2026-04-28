import { Order } from "@domain/entities/order.entity";
import { OrderRepository } from "@application/ports/order.repository";


export type CreateOrderInput = {
    customerId: string;
    orderId: string;
}
export type CreateOrderOutput = {
    order: string;
}

export class CreateOrder {
    constructor(private readonly repo: OrderRepository) {}

    async execute({orderId, customerId}: CreateOrderInput): Promise<CreateOrderOutput> {
        const exists = await this.repo.findById(orderId)
        if (exists) {
            throw new Error("Order already exists");
        }
        const order = new Order(orderId, customerId);
        await this.repo.save(order);
        return {order: order.id};
    }
}
