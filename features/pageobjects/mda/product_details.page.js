import { BasePage } from "./base.page";

class ProductDetailsPage extends BasePage {
    get lbl_titulo_produto() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/productTV");
    }

    get lbl_preco_produto() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/priceTV");
    }

    get lbl_quantidade() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/noTV");
    }

    get btn_aumentar_quantidade() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/plusIV");
    }

    get btn_diminuir_quantidade() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/minusIV");
    }

    get btn_adicionar_carrinho() {
        return driver.$("id:com.saucelabs.mydemoapp.android:id/cartBt");
    }

    async selecionarQuantidade(quantidadeDesejada) {
        if (!Number.isSafeInteger(quantidadeDesejada) || quantidadeDesejada < 1) {
            throw new Error(`Quantidade desejada inválida: ${quantidadeDesejada}`);
        }

        const texto = await this.lbl_quantidade.getText();
        const quantidadeAtual = Number(texto);
        if (!texto.trim() || !Number.isSafeInteger(quantidadeAtual) || quantidadeAtual < 0) {
            throw new Error(`Quantidade exibida inválida: "${texto}"`);
        }

        const diferenca = quantidadeDesejada - quantidadeAtual;
        const direcao = Math.sign(diferenca);
        for (let i = 1; i <= Math.abs(diferenca); i++) {
            const botao = diferenca > 0 ? this.btn_aumentar_quantidade : this.btn_diminuir_quantidade;
            await botao.click();

            const esperada = quantidadeAtual + i * direcao;
            await driver.waitUntil(
                async () => await this.lbl_quantidade.getText() === String(esperada),
                { timeoutMsg: `A quantidade não mudou para ${esperada} após o clique.` }
            );
        }
    }

    async adicionarAoCarrinho() {
        await this.btn_adicionar_carrinho.click();
    }
}

export const productDetailsPage = new ProductDetailsPage();
