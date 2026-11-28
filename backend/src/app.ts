import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import cors from 'cors';
import { MongoClient } from 'mongodb';
import mongoose from 'mongoose';
import productRouter from './routes/product'
import orderRouter from './routes/order'
import errorHandler from './middlewares/errorHandler';
import NotFoundError from './errors/not-found-error'
import { requestLogger, errorLogger } from './middlewares/logger'
dotenv.config();

const { PORT = 3000 , DB_ADDRESS = "mongodb://127.0.0.1:27017/weblarek" } = process.env;

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
mongoose.connect(DB_ADDRESS);
app.use(requestLogger)
app.use('/product', productRouter);
app.use('/order', orderRouter);
app.use(errorLogger)
app.use((req, res, next) => next(new NotFoundError('Маршрут не найден')));
app.use(errorHandler);
app.listen(PORT, () => {

    console.log(`App listening on port ${PORT}`)
})