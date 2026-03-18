const path = require('path');

console.log(path.sep);

const filePath = path.join('/content', 'subfolder', 'text.txt');
console.log(filePath);

const base = path.basename(filePath);
console.log(base);

const absolute = path.resolve(__dirname, 'Age_ka_ham_Add_kare_vese_add_hoga', 'content', 'subfolder', 'text.txt');
console.log(absolute);