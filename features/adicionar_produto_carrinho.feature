#language: pt
Funcionalidade: Adicionar produto ao carrinho

    Esquema do Cenário: Adicionar produto ao carrinho - <nome_produto> - Quantidade: <quantidade>
        Dado que abro o MyDemoApp
        E que o carrinho está vazio

        Quando seleciono o produto na "<posicao>"
        Então exibe a pagina de detalhe com o "<nome_produto>"
        E o "<preco_produto>"

        Quando seleciono a quantidade <quantidade>
        E adiciono o produto ao carrinho
        Então o indicador do carrinho deve exibir <quantidade>

        Quando acesso o carrinho
        Então devo visualizar a página "My Cart"
        E o nome do produto no carrinho deve ser "<nome_produto>"
        E o preço unitário no carrinho deve ser "<preco_produto>"
        E a quantidade do produto no carrinho deve ser <quantidade>
        E o preço total da compra deve ser "<preco_total>"

    Exemplos:
        | posicao | nome_produto              | preco_produto | quantidade | preco_total |
        | 0       | Sauce Labs Backpack       | $ 29.99       | 2          | $ 59.98     |
        | 3       | Sauce Labs Backpack (red) | $ 29.99       | 1          | $ 29.99     |
