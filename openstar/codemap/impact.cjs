const { fs, path, ts, root, rel, source, options, texts } = require('./common.cjs');
const arg = process.argv[2];
if (!arg) {
    console.error('Usage: node openstar/codemap/impact.cjs file|folder|file#symbol');
    process.exit(1);
}
const [input, symbolName] = arg.split('#'), target = path.resolve(root, input);
if (!fs.existsSync(target))
    throw Error('Target does not exist: ' + input);
const importIndex = [];
const cache = ts.createModuleResolutionCache(root, x => x, options);
for (const f of source) {
    const info = ts.preProcessFile(fs.readFileSync(f, 'utf8'), true, true);
    for (const imp of info.importedFiles) {
        const r = ts.resolveModuleName(imp.fileName, f, options, ts.sys, cache).resolvedModule;
        if (r)
            importIndex.push([f, r.resolvedFileName]);
    }
}
const wanted = new Set(source.filter(f => f === target || f.startsWith(target + '/')));
let grow = true;
while (grow) {
    grow = false;
    for (const [f, t] of importIndex)
        if (wanted.has(t) && !wanted.has(f)) {
            wanted.add(f);
            grow = true;
        }
}
const p = ts.createProgram([...wanted], options), checker = p.getTypeChecker();
const sfs = p.getSourceFiles().filter(s => !s.fileName.includes('/node_modules/'));
const inside = f => f === target || f.startsWith(target + '/');
const canonical = s => { try {
    return s && (s.flags & ts.SymbolFlags.Alias) ? checker.getAliasedSymbol(s) : s;
}
catch {
    return s;
} };
const selected = new Set(), refs = [], edges = [], symbolEdges = [];
function visit(n, fn) { fn(n); ts.forEachChild(n, c => visit(c, fn)); }
for (const sf of sfs.filter(s => inside(s.fileName)))
    visit(sf, n => { if (ts.isIdentifier(n) && (!symbolName || n.text === symbolName)) {
        const s = canonical(checker.getSymbolAtLocation(n));
        if (s && (s.declarations || []).some(d => inside(d.getSourceFile().fileName)))
            selected.add(s);
    } });
if (symbolName && !selected.size)
    throw Error('Symbol not found: ' + symbolName);
function owner(n) { for (let a = n.parent; a; a = a.parent) {
    if (ts.isFunctionLike(a)) {
        const named = a.name || a.parent?.name;
        return { name: named?.getText() || '<anonymous>', node: a };
    }
} return { name: '<module>', node: n.getSourceFile() }; }
for (const sf of sfs)
    visit(sf, n => {
        const loc = sf.getLineAndCharacterOfPosition(n.getStart(sf)), base = { file: rel(sf.fileName), line: loc.line + 1 };
        if (ts.isStringLiteralLike(n) && ((ts.isImportDeclaration(n.parent) || ts.isExportDeclaration(n.parent)) && n.parent.moduleSpecifier === n || ts.isCallExpression(n.parent) && n.parent.arguments[0] === n && (n.parent.expression.kind === ts.SyntaxKind.ImportKeyword || n.parent.expression.getText() === 'require'))) {
            const r = ts.resolveModuleName(n.text, sf.fileName, p.getCompilerOptions(), ts.sys).resolvedModule;
            if (r)
                edges.push({ ...base, name: n.text, target: rel(r.resolvedFileName), kind: 'importer' });
        }
        if (ts.isIdentifier(n) || ts.isStringLiteral(n)) {
            const s = canonical(checker.getSymbolAtLocation(n));
            if (s) {
                const o = owner(n);
                const named = o.node.name || o.node.parent?.name;
                const callerSymbol = named ? canonical(checker.getSymbolAtLocation(named)) : undefined;
                symbolEdges.push({ ...base, name: n.getText(), caller: o.name, from: callerSymbol, to: s });
            }
            if (s && selected.has(s) && !(s.declarations || []).some(d => d === n.parent || d === n)) {
                const o = owner(n);
                refs.push({ ...base, name: n.getText(), caller: o.name, kind: ts.isCallExpression(n.parent) || ts.isPropertyAccessExpression(n.parent) && ts.isCallExpression(n.parent.parent) ? 'caller' : 'reference' });
            }
        }
    });
const reached = new Map(sfs.filter(s => inside(s.fileName)).map(s => [rel(s.fileName), 0]));
let change = true;
while (change) {
    change = false;
    for (const e of edges)
        if (reached.has(e.target) && !reached.has(e.file)) {
            reached.set(e.file, reached.get(e.target) + 1);
            change = true;
        }
}
const imports = edges.filter(e => reached.has(e.target) && !inside(path.join(root, e.file))).map(e => ({ ...e, depth: reached.get(e.target) + 1 }));
const symbolDepth = new Map([...selected].map(s => [s, 0]));
let more = true;
while (more) {
    more = false;
    for (const e of symbolEdges)
        if (e.from && symbolDepth.has(e.to) && !symbolDepth.has(e.from)) {
            symbolDepth.set(e.from, symbolDepth.get(e.to) + 1);
            more = true;
        }
}
const transitiveReferences = symbolEdges.filter(e => symbolDepth.has(e.to)).map(({ from, to, ...e }) => ({ ...e, depth: symbolDepth.get(to) + 1, kind: 'lexical reference/caller candidate' }));
console.log(JSON.stringify({ query: arg, scope: 'Repository source; transitive = reverse module dependency closure, not proven execution call chain', references: refs, transitiveReferences, importers: imports, transitiveFiles: [...reached].filter(([, d]) => d > 0).map(([file, depth]) => ({ file, depth })), textMatches: texts([input, symbolName, path.basename(target)], [rel(target)]), limitations: ['Computed dynamic imports, reflection, dependency injection and runtime plugin dispatch cannot be fully resolved.', 'Transitive importers of file#symbol are module-level candidates, not proof of symbol use.', 'Missing external types can prevent symbol resolution; no full build or runtime verification.'] }, null, 2));
