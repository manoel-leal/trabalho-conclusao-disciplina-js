export class TransacaoBancaria{
    pagamentos;

    constructor(){
        this.pagamentos = [];
    }

    realizarPagamento(codigoBarras, empresa, valor){
        let pagamento = {
            codigoBarras: codigoBarras,
            empresa: empresa,
            valor: valor,
            categoria: null
        };

        if(pagamento.valor > 100.00){
            pagamento.categoria = 'cara';
        } else {
            pagamento.categoria = 'padrão';
        }

        this.pagamentos.push(pagamento);
    }

    consultarUltimoPagamento(){
        return this.pagamentos.at(-1);
    }
}