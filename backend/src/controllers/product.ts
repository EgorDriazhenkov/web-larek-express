import { Request, Response, NextFunction } from 'express';
import Product from '../models/product'
import { Error as MongooseError } from 'mongoose';
import BadRequestError from '../errors/bad-request-error'
import ConflictError from '../errors/conflict-error'

export const returnAllProducts = (req:Request, res:Response, next:NextFunction) => {
  return Product.find({})
    .then((product) => res.send({ "items": product,  "total": product.length }))
  .catch((error: any) => {
    if (error instanceof Error && error.message.includes('E11000')) {
      return next(new ConflictError(error.message));
    }
    if (error instanceof MongooseError.ValidationError) {
      return next(new BadRequestError(error.message));
    }
    next(error)
  })
}

export const createProduct = (req:Request, res:Response, next:NextFunction) => {
  return Product.create(req.body)
  .then (product => res.send({ "item": product}))
  .catch((error: any) => {
    if (error instanceof Error && error.message.includes('E11000')) {
      return next(new ConflictError(error.message));
    }
    if (error instanceof MongooseError.ValidationError) {
      return next(new BadRequestError(error.message));
    }
    next(error)
  })
}