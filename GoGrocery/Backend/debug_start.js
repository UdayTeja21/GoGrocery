const fs = require('fs');
const path = require('path');

const checkFile = (p) => {
    const exists = fs.existsSync(p);
    console.log(`[${exists ? 'OK' : 'MISSING'}] ${p}`);
    return exists;
};

const tryRequire = (p) => {
    try {
        require(p);
        console.log(`[LOADED] ${p}`);
    } catch (e) {
        console.log(`[FAILED] ${p}: ${e.message}`);
        if (e.stack) {
            // console.log(e.stack);
        }
    }
};

console.log('--- PATH DIAGNOSTICS ---');
console.log('CWD:', process.cwd());

const base = './src';
checkFile(base);
checkFile(path.join(base, 'server.js'));
checkFile(path.join(base, 'app.js'));
checkFile(path.join(base, 'config/db.js'));
checkFile(path.join(base, 'utils/AppError.js'));
checkFile(path.join(base, 'api/routes/productRoutes.js'));
checkFile(path.join(base, 'api/controllers/productController.js'));
checkFile(path.join(base, 'core/services/productService.js'));
checkFile(path.join(base, 'core/repositories/productRepository.js'));
checkFile(path.join(base, 'models/productModel.js'));

console.log('\n--- MODULE LOAD TEST ---');
tryRequire('./src/utils/AppError');
tryRequire('./src/config/db');
tryRequire('./src/models/productModel');
tryRequire('./src/core/repositories/productRepository');
tryRequire('./src/core/services/productService');
tryRequire('./src/api/controllers/productController');
tryRequire('./src/api/routes/productRoutes');
tryRequire('./src/app');
tryRequire('./src/server');
