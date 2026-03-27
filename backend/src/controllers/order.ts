import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';

export const createOrder = (req: Request, res: Response, next: NextFunction) => {
  const { total, items } = req.body;

  if (!items || items.length === 0) {
    return next(new BadRequestError('Список товаров не может быть пустым'));
  }

  return Product.find({ _id: { $in: items } })
    .then((products) => {
      if (products.length !== items.length) {
        return next(new BadRequestError('Один или несколько товаров не найдены'));
      }

      const hasNullPrice = products.some((product) => product.price === null);
      if (hasNullPrice) {
        return next(new BadRequestError('Один или несколько товаров не продаются'));
      }

      const calculatedTotal = products.reduce((sum, product) => sum + (product.price as number), 0);
      if (calculatedTotal !== total) {
        return next(new BadRequestError('Сумма заказа не совпадает'));
      }

      return res.send({
        id: faker.string.uuid(),
        total,
      });
    })
    .catch((err) => next(err));
};
