export type OrderItemProps = {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
};

export class OrderItem {
  readonly id: string;
  readonly productId: string;
  readonly productName: string;
  readonly quantity: number;
  readonly unitPrice: number;
  readonly subtotal: number;

  constructor(props: OrderItemProps) {
    this.id = props.id;
    this.productId = props.productId;
    this.productName = props.productName;
    this.quantity = props.quantity;
    this.unitPrice = props.unitPrice;
    this.subtotal = props.quantity * props.unitPrice;
  }
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

export type OrderProps = {
  id: string;
  customerId: string;
  items: OrderItem[];
  status: OrderStatus;
  totalAmount: number;
  createdAt: Date;
  updatedAt: Date;
};

export class Order {
  readonly id: string;
  readonly customerId: string;
  readonly items: OrderItem[];
  readonly status: OrderStatus;
  readonly totalAmount: number;
  readonly createdAt: Date;
  readonly updatedAt: Date;

  constructor(props: OrderProps) {
    this.id = props.id;
    this.customerId = props.customerId;
    this.items = props.items;
    this.status = props.status;
    this.totalAmount = props.totalAmount;
    this.createdAt = props.createdAt;
    this.updatedAt = props.updatedAt;
  }
}