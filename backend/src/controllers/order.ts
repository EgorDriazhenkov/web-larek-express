import { Request, Response, NextFunction } from 'express';
import mongoose, { Error as MongooseError } from 'mongoose';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';

interface IOrder {
  items: string[],
  email: string,
  phone: string,
  address: string,
  total: number,
  payment: 'card' | 'online'
}

const orderSchema = new mongoose.Schema<IOrder>({
  items: {
    type: [{
      type: String,
      validate: [{
        async validator(id: string) {
          const item = await Product.findById(id);
          return Boolean(item);
        },
        message: (props: any) => `Товар с id ${props.value} не существует в магазине`,
      },
      {
        async validator(id: string) {
          const item = await Product.findById(id);
          if (!item) return false;
          return item.price !== null;
        },
        message: (props: any) => `Товар с id ${props.value} не продается`,
      },
      ],
    }],
    validate: {
      validator: (items: string[]) => items.length > 0,
      message: 'Список товаров не может быть пустым',
    },
  },

  total: {
    type: Number,
    required: [true, 'Поле "total" должно быть заполнено'],
    validate: {
      async validator(this: any, total: number) {
        const products = await Product.find({ _id: { $in: this.items } })
          .select('price')
          .lean();
        const totalPrice = products.reduce((acc, product) => acc + product.price, 0);
        return totalPrice === total;
      },
      message: 'Неверная сумма заказа',
    },
  },
  payment: {
    type: String,
    required: [true, 'Поле "payment" должно быть заполнено'],
    enum: {
      values: ['card', 'online'],
      message: 'Поле "payment" должен быть card или online',
    },
  },
  email: {
    type: String,
    required: [true, 'Поле "email" должно быть заполнено'],
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Неправильный формат email'],
  },
  phone: {
    type: String,
    required: [true, 'Поле "phone" должно быть заполнено'],
  },
  address: {
    type: String,
    required: [true, 'Поле "address" должно быть заполнено'],
  },
});

const OrdetValidator = mongoose.model<IOrder>('order', orderSchema);

const createOrder = async (req:Request, res:Response, next:NextFunction) => {
  const order = new OrdetValidator(req.body);

  try {
    await order.validate();
  } catch (error: any) {
    if (error instanceof MongooseError.ValidationError) {
      return next(new BadRequestError(error.message));
    }
    return next(error);
  }
  return res.send({
    id: faker.string.uuid(),
    total: req.body.total,
  });
};
export default createOrder;
