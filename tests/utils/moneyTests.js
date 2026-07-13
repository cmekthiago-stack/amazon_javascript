import {formatCurrency} from '../../scripts/utils/money.js'

describe('test suite: formatCurrency', () => {
    it('converts cents to dollars', () => {
        expect(formatCurrency(1095)).toEqual('10.95');
    });

    it('rounds cents to nearest cent', () => {
      expect(formatCurrency(1000.50)).toEqual('10.01');
    });

    it('rounds it to the nearest dollar', () => {
        expect(formatCurrency(1000.04)).toEqual('10.00');
    });

    it('works with zeros', () => {
      expect(formatCurrency(0)).toEqual('0.00');
    });

    it('handles negative numbers', () => {
        expect(formatCurrency(-1000)).toEqual('-10.00');
    });

});