import { BasePage } from "./base.page";

class CartPage extends BasePage {
    get lbl_titulo_pagina() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/productTV");
    }

    get lbl_nome_produto() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/titleTV");
    }

    get lbl_preco_unitario() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/priceTV");
    }

    get lbl_quantidade_produto() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/noTV");
    }

    get lbl_preco_total() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/totalPriceTV");
    }
}

export const cartPage = new CartPage();
