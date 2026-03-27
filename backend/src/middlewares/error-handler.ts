import { Request, Response, NextFunction } from 'express';

interface CustomError {
  statusCode: number;
  message: string;
}

const errorHandler = (err: CustomError, req: Request, res: Response, next: NextFunction) => {
  const { statusCode = 500, message } = err;
  res.status(statusCode).send({ message: statusCode === 500 ? 'Ошибка сервера' : message });
};

export default errorHandler;
