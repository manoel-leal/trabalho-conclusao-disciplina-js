import { TransacaoBancaria } from "../src/TransacaoBancaria.js";
import assert from "node:assert";

describe('Realizar pagamento', () => {
    it('Deve realizar o pagamento de categoria padrão', () => {
        const transacaoBancaria = new TransacaoBancaria();

        transacaoBancaria.realizarPagamento('12348934309', 'Empresa teste', 100.00);

        assert.equal(transacaoBancaria.consultarUltimoPagamento().categoria, 'padrão');
    });

    it('Deve realizar pagamento de categoria cara', () => {
        const transacaoBancaria = new TransacaoBancaria();

        transacaoBancaria.realizarPagamento('12348934309', 'Empresa teste', 100.01);

        assert.equal(transacaoBancaria.consultarUltimoPagamento().categoria, 'cara');
    });

    it('Deve realizar a consulta do último pagamento com sucesso', () => {
        const transacaoBancaria = new TransacaoBancaria();

        transacaoBancaria.realizarPagamento('12348934310', 'Empresa teste', 100.01);
        transacaoBancaria.realizarPagamento('12348934309', 'Outra empresa', 100.00);

        assert.equal(transacaoBancaria.consultarUltimoPagamento().codigoBarras, '12348934309');
        assert.equal(transacaoBancaria.consultarUltimoPagamento().empresa, 'Outra empresa');
        assert.equal(transacaoBancaria.consultarUltimoPagamento().valor, 100.00);
        assert.equal(transacaoBancaria.consultarUltimoPagamento().categoria, 'padrão');
    })
});