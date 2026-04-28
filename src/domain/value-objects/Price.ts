import {Currency} from "./Currency.js";

export class Price {
    private constructor(readonly amount: number, readonly currency: Currency) {}
    static create(amount: number, currency: Currency): Price {
        if (amount < 0) {
            throw new Error("Price amount cannot be negative");
        }
        const rounded = Math.round(amount * 100) / 100;
        return new Price(rounded, currency);
    }
}