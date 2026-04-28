export type ProductProps = {
  id: string;
  name: string;
  sku: string;
  price: number;
  description: string;
  createdAt: Date;
};

export class Product {
  readonly id: string;
  readonly name: string;
  readonly sku: string;
  readonly price: number;
  readonly description: string;
  readonly createdAt: Date;

  constructor(props: ProductProps) {
    this.id = props.id;
    this.name = props.name;
    this.sku = props.sku;
    this.price = props.price;
    this.description = props.description;
    this.createdAt = props.createdAt;
  }
}