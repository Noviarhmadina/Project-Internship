const fs = require('fs');
const path = require('path');

function processDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDir(fullPath);
        } else if (fullPath.match(/\.(tsx?|jsx?)$/)) {
            let content = fs.readFileSync(fullPath, 'utf8');
            // Regex to remove the @version from package imports
            const newContent = content.replace(/from (['"`])([^'"`]+?)@[0-9]+\.[0-9]+\.[0-9]+.*?(\1)/g, 'from $1$2$3');
            if (content !== newContent) {
                fs.writeFileSync(fullPath, newContent);
                console.log('Fixed imports in', fullPath);
            }
        }
    }
}

processDir('src');
