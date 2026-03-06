import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = 'C:\\Users\\VICTUS\\.gemini\\antigravity\\brain\\4191d01b-82a5-4329-bf90-2b264c63d73e';
const destDir = path.join(__dirname, 'public', 'images');

fs.readdirSync(srcDir).forEach(f => {
    if (f.endsWith('.png') && !f.startsWith('home_page') && !f.startsWith('shop_page') && !f.startsWith('product_detail_page') && !f.startsWith('click_feedback') && !f.startsWith('quiet_luxury_demo') && !f.startsWith('editorial_upgrade_demo')) {
        const extI = f.lastIndexOf('_177');
        if (extI !== -1) {
            const pfx = f.substring(0, extI);
            fs.copyFileSync(path.join(srcDir, f), path.join(destDir, pfx + '.webp'));
            console.log(`Copied ${f} to ${pfx}.webp`);
        }
    }
});
