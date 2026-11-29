import { Request, Response, NextFunction } from 'express';
import { Error as MongooseError } from 'mongoose';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';
import ConflictError from '../errors/conflict-error';

export const returnAllProducts = (
  _req:Request,
  res:Response,
  next:NextFunction,
) => Product.find({})
  .then((product) => res.send({ items: product, total: product.length }))
  .catch((error: Error) => {
    if (error instanceof Error && error.message.includes('E11000')) {
      return next(new ConflictError(error.message));
    }
    if (error instanceof MongooseError.ValidationError) {
      return next(new BadRequestError(error.message));
    }
    return next(error);
  });

export const createProduct = (
  req:Request,
  res:Response,
  next:NextFunction,
) => Product.create(req.body)
  .then((product) => res.send({ item: product }))
  .catch((error: Error) => {
    if (error instanceof Error && error.message.includes('E11000')) {
      return next(new ConflictError(error.message));
    }
    if (error instanceof MongooseError.ValidationError) {
      return next(new BadRequestError(error.message));
    }
    return next(error);
  });
