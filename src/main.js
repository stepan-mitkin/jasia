const fs = require('fs').promises;
const path = require('path');
const esprima = require('esprima');
const escodegen = require('escodegen');
const {jasia} = require('./jasia');

function getArguments() {
    const args = process.argv.slice(2);
    const result = {
        input: null,
        output: null,
        model: null
    };

    for (let i = 0; i < args.length; i++) {
        const arg = args[i];

        if (arg === "--output" || arg === "--model" || arg === "--diagrams" || arg === "--format") {
            if (!args[i + 1] || args[i + 1].startsWith("--")) {
                console.error(`Missing value for ${arg}`);
                process.exit(1);
            }
            result[arg.slice(2)] = args[++i];
        } else if (arg.startsWith("--")) {
            console.error(`Unknown option: ${arg}`);
            process.exit(1);
        } else if (result.input === null) {
            result.input = arg;
        } else {
            console.error(`Unexpected argument: ${arg}`);
            process.exit(1);
        }
    }

    if (!result.input) {
        console.log("Usage: node main.js <input directory> [--output output.js] [--model model.json] [--diagrams some_folder]");
        process.exit(1);
    }

    return result;
}

function getBaseName(pathToFolder) {
    const normalized = path.resolve(pathToFolder);
    return path.basename(normalized);
}

async function readInput(directory) {
    const output = {};
    const entries = await fs.readdir(directory, { withFileTypes: true });

    for (const entry of entries) {
        if (!entry.isFile()) {
            continue;
        }

        const ext = path.extname(entry.name);
        if (ext !== ".js" && ext !== ".json") {
            continue;
        }

        const filePath = path.join(directory, entry.name);
        output[entry.name] = await fs.readFile(filePath, "utf8");
    }

    return output;
}

function parseInput(input) {
    const classes = Object.create(null);

    for (const [filename, content] of Object.entries(input)) {
        const ext = path.extname(filename);
        const name = path.basename(filename, ext);

        let bucket;
        if (classes[name]) {
            bucket = classes[name];
        } else {
            bucket = {name:name};
            classes[name] = bucket;
        }

        if (ext === ".json") {
            try {
                const manifest = JSON.parse(content);
                bucket.manifest = manifest;
            } catch (error) {
                throw new Error(`${filename}: ${error.message}`);
            }
        } else if (ext === ".js") {
            try {
                const ast = esprima.parseScript(content);
                bucket.ast = ast;
            } catch (error) {
                throw new Error(`${filename}: ${error.message}`);
            }
        } else {
            throw new Error(`Unexpected file type: ${filename}`);
        }
    }

    var result = {}
    for (var name in classes) {
        const bucket = classes[name];
        if (bucket.ast && bucket.manifest) {
            result[name] = bucket;
        }
    }

    return result;
}

async function main() {
    const args = getArguments();
    const moduleName = getBaseName(args.input);
    const input = await readInput(args.input);
    const classes = parseInput(input);    
    const jasiaUnit = jasia();
    const jcbuild = jasiaUnit.build(moduleName, classes, args);
    var models = JSON.stringify(jcbuild.models, null, 2)
    await fs.writeFile(args.model, models, 'utf8');
    if (args.model) {
    } else {
        console.log(models);
    }
    const formatted = escodegen.generate(jcbuild.ast);
    if (args.output) {
        await fs.writeFile(args.output, formatted, 'utf8');
    } else {
        console.log(formatted);
    }    
    if (args.diagrams) {
        const diagramsDir = args.diagrams;
        await fs.mkdir(diagramsDir, { recursive: true });
        for (var diagram of jcbuild.diagrams) {
            const diagramPath = `${diagramsDir}/${diagram.name}.free`;
            var content = JSON.stringify(diagram, null, 4);
            await fs.writeFile(diagramPath, content, 'utf8');
        }
    }
}

main().catch(error => {
    console.error(error);
    process.exit(1);
});