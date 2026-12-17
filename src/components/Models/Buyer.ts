import { IBuyer } from '../../types';

export class Buyer {
    data: IBuyer = {
        payment: '',
        email: '',
        phone: '',
        address: '',
    };

    setData(data: Partial<IBuyer>): void {
        this.data = { ...this.data, ...data };
    }

    getData(): IBuyer {
        return this.data;
    }

    clear(): void {
        this.data = {
            payment: '',
            email: '',
            phone: '',
            address: '',
        };
    }
}
