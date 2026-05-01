import type { CustomerRepository } from "../../../domain/repositories/customer.repository";

export class DeleteCustomerUseCase {
    constructor(private repository: CustomerRepository) {}

    async execute(id: string) {
        if (!id) {
            throw new Error("Customer id is required");
        }

        const existing = await this.repository.findById(id);

        if (!existing) {
            throw new Error("Customer not found");
        }

        await this.repository.delete(id);

        return {
            success: true,
            message: "Customer deleted",
        };
    }
}