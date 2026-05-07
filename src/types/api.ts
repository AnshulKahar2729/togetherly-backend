import { AppError } from "../errors/app-error";

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export class ApiSuccessResponse<TData> {
  public readonly success: true = true;
  public readonly message: string;
  public readonly data: TData;

  public constructor({ data, message }: { data: TData; message: string }) {
    this.data = data;
    this.message = message;
  }
}

export class ApiPaginatedResponse<TData> {
  public readonly success: true = true;
  public readonly message: string;
  public readonly data: TData[];
  public readonly pagination: PaginationMeta;

  public constructor({
    data,
    pagination,
    message,
  }: {
    data: TData[];
    pagination: PaginationMeta;
    message: string;
  }) {
    this.data = data;
    this.pagination = pagination;
    this.message = message;
  }
}

export class ApiErrorResponse {
  public readonly success: false = false;
  public readonly error: {
    message: string;
    statusCode: number;
  };

  public constructor({ err }: { err: AppError }) {
    this.error = { message: err.message, statusCode: err.statusCode };
  }
}
