import assert from 'node:assert/strict';
import {products,money} from '../src/products.js';
assert.deepEqual(products.map(p=>p.id),[11,12,13,14,15]);
assert.equal(new Set(products.map(p=>p.id)).size,5);
assert.equal(products.find(p=>p.id===12).price,2499.99);
assert.equal(products.filter(p=>p.room==='Bedroom').length,2);
assert.equal(money(products[0].price*2),'$3,799.98');
assert.ok(products.every(p=>p.thumbnail.startsWith('https://cdn.dummyjson.com/product-images/furniture/')));
console.log('6 data assertions passed. Browser interactions require separate testing.');
