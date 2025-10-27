import type { Request, Response, NextFunction } from 'express';

interface AppError extends Error {
  statusCode?: number;
}

export function errorHandler(
  err: AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  
  console.error('Error:', err);

  
  const statusCode = err.statusCode || 500;

  
  if (statusCode === 500) {
    
    res.status(500).json({
      success: false,
      message: 'Server Error'
    });
  } else {
    
    res.status(statusCode).json({
      error: {
        status: statusCode,
        message: err.message || 'An error occurred'
      }
    });
  }
}