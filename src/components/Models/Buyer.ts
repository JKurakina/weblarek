import { IBuyer, TValidationErrors } from '../../types';

export class Buyer {
    private data: IBuyer = {
        payment: '',
        email: '',
        phone: '',
        address: '',
    };

    setData(data: Partial<IBuyer>): void {
        this.data = { ...this.data, ...data };
    }

    getData(): IBuyer {
        return { ...this.data };
    }

    clear(): void {
        this.data = {
            payment: '',
            email: '',
            phone: '',
            address: '',
        };
    }

    validate(): TValidationErrors {
        const errors: TValidationErrors = {};

        if (!this.data.payment.trim()) {
            errors.payment = 'Не выбран вид оплаты';
        }

        if (!this.data.email.trim()) {
            errors.email = 'Укажите емэйл';
        }

        if (!this.data.phone.trim()) {
            errors.phone = 'Укажите телефон';
        }

        if (!this.data.address.trim()) {
            errors.address = 'Укажите адрес';
        }

        return errors;
    }
}
