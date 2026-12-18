import { IApi, TOrder, TOrderResponse, TProductsResponse } from '../types';

export class WebLarekApi {
    constructor(private api: IApi) {}

    getProducts(): Promise<TProductsResponse> {
        return this.api.get<TProductsResponse>('/product/');
    }

    createOrder(order: TOrder): Promise<TOrderResponse> {
        return this.api.post<TOrderResponse>('/order/', order);
    }
}
