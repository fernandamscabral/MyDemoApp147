class HeaderComponent {
    get btn_carrinho() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/cartRL");
    }

    get lbl_quantidade_carrinho() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/cartTV");
    }

    async acessarCarrinho() {
        await this.btn_carrinho.click();
    }
}

export const headerComponent = new HeaderComponent();
