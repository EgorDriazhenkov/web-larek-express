import { Error as MongooseError } from 'mongoose';
import { Request, Response, NextFunction } from 'express';
import BadRequestError from '../errors/bad-request-error';
import NotFoundError from '../errors/not-found-error';
import ConflictError from '../errors/conflict-error';

const errorHandler = (error: any, _req:Request, res:Response, _next:NextFunction) => {
  if (error instanceof BadRequestError
    || error instanceof MongooseError.ValidationError
    || error instanceof MongooseError.CastError) {
    return res.status(400).send({ message: 'Ошибка валидации данных ' });
  }

  if (error instanceof NotFoundError) {
    return res.status(404).send({ message: 'Упс, ничего не найдено, но мы пытались(' });
  }

  if (error instanceof ConflictError) {
    return res.status(409).send({ message: 'Товар с таким заголовком уже существует' });
  }

  return res.status(500).send({ message: 'Произошла странная и непонятная ошибка', error });
};

export default errorHandler;
