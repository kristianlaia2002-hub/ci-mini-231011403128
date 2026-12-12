const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { hitungIPK, predikatIPK } = require('../ipk');

describe('Pengujian modul IPK', () => {
  it('menghitung IPK dengan benar dan menentukan predikat', () => {
    const dataNilai = [
      { matkul: 'Pemrograman Web', sks: 3, nilai: 4.0 },
      { matkul: 'Rekayasa Perangkat Lunak', sks: 3, nilai: 3.5 },
      { matkul: 'Basis Data', sks: 2, nilai: 3.0 },
    ];

    const ipk = hitungIPK(dataNilai);
    assert.equal(ipk, 3.56);
    assert.equal(predikatIPK(ipk), 'Cum Laude');
  });

  it('mengembalikan 0 jika data kosong', () => {
    assert.equal(hitungIPK([]), 0);
    assert.equal(predikatIPK(0), 'Cukup');
  });
});
