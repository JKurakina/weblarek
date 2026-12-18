import './scss/styles.scss';

import { Api } from './components/base/Api';
import { WebLarekApi } from './components/WebLarekApi';
import { apiProducts } from './utils/data';
import { API_URL } from './utils/constants';
import { Products } from './components/Models/Products';
import { Basket } from './components/Models/Basket';
import { Buyer } from './components/Models/Buyer';

// это пока вместо интерфейса
const productsModel = new Products();
const basketModel = new Basket();
const buyerModel = new Buyer();

console.log('--- Каталог ---');

productsModel.setItems(apiProducts.items);
console.log('Массив товаров из каталога:', productsModel.getItems());
console.log('Товар по id:', productsModel.getItem(apiProducts.items[0].id));
console.log('Товар по несуществующему id:', productsModel.getItem('no-such-id'));

const firstProduct = productsModel.getItem(apiProducts.items[0].id) ?? null;
productsModel.setSelected(firstProduct);
console.log('Выбранный товар:', productsModel.getSelected());

productsModel.setSelected(null);
console.log('Выбранный товар после сброса:', productsModel.getSelected());

console.log('--- Корзина ---');

const productWithPrice = apiProducts.items[0];
const anotherProduct = apiProducts.items[1];
const productWithoutPrice = apiProducts.items.find((item) => item.price === null);

console.log('Корзина сразу после создания:', basketModel.getItems());
console.log('Количество в пустой корзине:', basketModel.getCount());
console.log('Сумма пустой корзины:', basketModel.getTotal());

basketModel.addItem(productWithPrice);
basketModel.addItem(anotherProduct);
basketModel.addItem(productWithPrice);
console.log('Товары после повторного добавления того же товара:', basketModel.getItems());
console.log('Количество товаров:', basketModel.getCount());
console.log('Сумма корзины:', basketModel.getTotal());
console.log('Товар уже в корзине:', basketModel.hasItem(productWithPrice.id));

if (productWithoutPrice) {
    basketModel.addItem(productWithoutPrice);
    console.log('Корзина после попытки добавить товар без цены:', basketModel.getItems());
    console.log('Сумма после попытки добавить товар без цены:', basketModel.getTotal());
}

basketModel.removeItem(anotherProduct);
console.log('Товары после удаления одного:', basketModel.getItems());
console.log('Удалённый товар ещё в корзине:', basketModel.hasItem(anotherProduct.id));

basketModel.clear();
console.log('Корзина после очистки:', basketModel.getItems());
console.log('Количество после очистки:', basketModel.getCount());
console.log('Сумма после очистки:', basketModel.getTotal());

console.log('--- Покупатель ---');

console.log('Данные покупателя сразу после создания:', buyerModel.getData());
console.log('Ошибки валидации пустых полей:', buyerModel.validate());

buyerModel.setData({ address: 'Санкт-Петербург, Невский 1' });
console.log('После сохранения только адреса:', buyerModel.getData());

buyerModel.setData({ payment: 'card' });
console.log('После сохранения способа оплаты:', buyerModel.getData());

buyerModel.setData({ email: '   ', phone: '   ' });
console.log('После полей из пробелов:', buyerModel.getData());
console.log('Ошибки при полях из пробелов:', buyerModel.validate());

buyerModel.setData({
    email: 'test@test.ru',
    phone: '+71234567890',
});
console.log('После заполнения всех полей:', buyerModel.getData());
console.log('Ошибки, когда все поля заполнены:', buyerModel.validate());

buyerModel.clear();
console.log('Данные покупателя после очистки:', buyerModel.getData());
console.log('Ошибки после очистки:', buyerModel.validate());

console.log('--- Запрос каталога с сервера ---');

const api = new WebLarekApi(new Api(API_URL));

api.getProducts()
    .then((data) => {
        productsModel.setItems(data.items);
        console.log('Каталог, сохранённый из ответа сервера:', productsModel.getItems());
    })
    .catch((error) => {
        console.error('Не удалось загрузить каталог с сервера:', error);
    });
