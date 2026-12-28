import { Given, Then, When } from "@wdio/cucumber-framework";
import { cartPage } from "../../pageobjects/mda/cart.page";
import { headerComponent } from "../../pageobjects/mda/header.component";
import { productsPage } from "../../pageobjects/mda/products.page";
import { productDetailsPage } from "../../pageobjects/mda/product_details.page";
 
Given("que abro o MyDemoApp", async () => {
    const img_produto = productsPage.get_img_produto(0);
    await expect(img_produto).toBeDisplayed();
});

Given("que o carrinho está vazio", async () => {
    await expect(headerComponent.btn_carrinho).toBeDisplayed();
    await expect(headerComponent.lbl_quantidade_carrinho).not.toBeDisplayed();
});

When("seleciono o produto na {string}", async (posicao) => {
    await productsPage.get_img_produto(posicao).click();
});

Then("exibe a pagina de detalhe com o {string}", async (nome_produto) => {
    const lbl_nome_produto = productDetailsPage.lbl_titulo_produto;
    await expect(lbl_nome_produto).toHaveText(nome_produto);
});

Then("o {string}", async (preco_produto) => {
    await productDetailsPage.arrastaParaCima();
    const lbl_preco_produto = productDetailsPage.lbl_preco_produto;
    await expect(lbl_preco_produto).toHaveText(preco_produto);
});

When("seleciono a quantidade {int}", async (quantidade) => {
    await productDetailsPage.selecionarQuantidade(quantidade);
});

When("adiciono o produto ao carrinho", async () => {
    await productDetailsPage.adicionarAoCarrinho();
});

Then("o indicador do carrinho deve exibir {int}", async (quantidade) => {
    await expect(headerComponent.lbl_quantidade_carrinho).toHaveText(String(quantidade));
});

When("acesso o carrinho", async () => {
    await headerComponent.acessarCarrinho();
});

Then("devo visualizar a página {string}", async (titulo) => {
    await expect(cartPage.lbl_titulo_pagina).toHaveText(titulo);
});

Then("o nome do produto no carrinho deve ser {string}", async (nome) => {
    await expect(cartPage.lbl_nome_produto).toHaveText(nome);
});

Then("o preço unitário no carrinho deve ser {string}", async (preco) => {
    await expect(cartPage.lbl_preco_unitario).toHaveText(preco);
});

Then("a quantidade do produto no carrinho deve ser {int}", async (quantidade) => {
    await expect(cartPage.lbl_quantidade_produto).toHaveText(String(quantidade));
});

Then("o preço total da compra deve ser {string}", async (total) => {
    await expect(cartPage.lbl_preco_total).toHaveText(total);
});
