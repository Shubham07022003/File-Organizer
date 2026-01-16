import fs from 'fs/promises';
import path from 'path';
import readline from 'readline';

const EXTENSION_MAP = {
    'Images': ['.jpg', '.jpeg', '.png', '.gif', '.svg', '.webp'],
    'Documents': ['.pdf', '.doc', '.docx', '.txt', '.xlsx', '.csv'],
    'Archives': ['.zip', '.tar', '.gz', '.rar', '.7z'],
    'Scripts': ['.js', '.py', '.sh', '.html', '.css'],
    'Media': ['.mp4', '.mov', '.mp3', '.wav']
};

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


const askQuestion = (query) => new Promise((resolve) => rl.question(query, resolve));

function getTargetFolder(extension) {
    for (const [folder, extensions] of Object.entries(EXTENSION_MAP)) {
        if (extensions.includes(extension.toLowerCase())) {
            return folder;
        }
    }
    return 'Others';
}

async function organizeDirectory(targetPath) {
    try {
        const resolvedPath = path.resolve(targetPath);
        const stats = await fs.stat(resolvedPath);

        if (!stats.isDirectory()) {
            console.error(`\x1b[31mError: "${targetPath}" is not a valid directory.\x1b[0m`);
            return;
        }

        console.log(`\x1b[36mScanning: ${resolvedPath}...\x1b[0m`);
        const files = await fs.readdir(resolvedPath);
        let movedCount = 0;

        for (const file of files) {
            const oldPath = path.join(resolvedPath, file);
            const fileStat = await fs.lstat(oldPath);

          
            if (fileStat.isDirectory() || file === 'organizer.js') continue;

            const ext = path.extname(file);
            const folderName = getTargetFolder(ext);
            const folderPath = path.join(resolvedPath, folderName);

            await fs.mkdir(folderPath, { recursive: true });

            const newPath = path.join(folderPath, file);

            try {
                await fs.rename(oldPath, newPath);
                console.log(`  \x1b[32m✔\x1b[0m Moved \x1b[1m${file}\x1b[0m to ${folderName}/`);
                movedCount++;
            } catch (moveError) {
                console.error(`  \x1b[31m✘\x1b[0m Failed to move ${file}: ${moveError.message}`);
            }
        }

        console.log(`\n\x1b[35m✨ Done! Organized ${movedCount} files.\x1b[0m`);

    } catch (error) {
        console.error(`\x1b[31mCritical Error: ${error.message}\x1b[0m`);
    } finally {
        rl.close();
    }
}


async function startApp() {
    console.log("\x1b[1m--- 📂 Node.js File Organizer ---\x1b[0m\n");
    
    const userInput = await askQuestion("Enter the full path of the directory you want to organize: ");
    
    if (!userInput.trim()) {
        console.log("\x1b[33mNo path provided. Exiting...\x1b[0m");
        rl.close();
        return;
    }

    const confirm = await askQuestion(`Are you sure you want to organize "${userInput}"? (y/n): `);
    
    if (confirm.toLowerCase() === 'y') {
        await organizeDirectory(userInput);
    } else {
        console.log("\x1b[33mOperation cancelled.\x1b[0m");
        rl.close();
    }
}

startApp();