function jasia() {
var unit = {};

var absBottom, nextId;
const iconHeight = 50;
const verticalSpace = 20;
const horizontalSpace = 30;
const ctrName = 'ctr';
nextId = 1;
absBottom = 0;
var gWrites = undefined;
function addArrow(items, begin, end) {
    var id, item, style;
    id = makeId();
    id = makeId();
    style = { 'headStyle': 'arrow' };
    item = {
        'type': 'connection',
        begin: begin,
        end: end,
        role: 'horizontal',
        style: JSON.stringify(style),
        zIndex: nextId
    };
    items[id] = item;
}
function addChildrenToStructure(context, node, selfName) {
    var _collection_2, args, child, event, handler, varName;
    if (node.children) {
        context.output.push(createAssignment(createMember(selfName, 'children'), createArray()));
        for (child of node.children) {
            varName = makeChildVar(context);
            if (child.data) {
                args = [createObjectLiteral(child.data)];
            } else {
                args = [];
            }
            context.output.push(createDeclaration(varName, createCallExp(createIdentifier(child.type), args)));
            context.output.push(createCall(createMemberExpression(createMember(selfName, 'children'), createIdentifier('push')), [createIdentifier(varName)]));
            if (child.name) {
                context.output.push(createAssignment(createMember('self', child.name), createIdentifier(varName)));
            }
            if (child.events) {
                _collection_2 = child.events;
                for (event in _collection_2) {
                    handler = _collection_2[event];
                    context.output.push(createAssignment(createMember(varName, event), createIdentifier(handler)));
                }
            }
            addChildrenToStructure(context, child, varName);
        }
    }
}
function addCtrCall(context, cls) {
    var args, body, call, ctr;
    ctr = context.functions[ctrName];
    if (ctr) {
        args = getParams(ctr);
        body = cls.body.body;
        if (ctr.async) {
            call = createAsyncCall(createIdentifier(ctrName), args);
            cls.async = true;
        } else {
            call = createCall(createIdentifier(ctrName), args);
        }
        body.push(call);
    }
}
function addExports(body, names) {
    var exp, name;
    exp = createObjectExpression();
    for (name of names) {
        exp.properties.push(createProperty(name, createIdentifier(name)));
    }
    body.push(createAssignment(createMember('module', 'exports'), exp));
}
function addFunctions(context, clsBody) {
    var fun, name, names;
    names = getSortedKeys(context.functions);
    for (name of names) {
        fun = context.functions[name];
        clsBody.push(fun);
    }
}
function addHeader(items, text) {
    var header, headerId, style;
    headerId = addRectItem(items, 'text', 0, 0, calculateItemWidth(text), iconHeight, text);
    style = { font: 'bold 20px Arimo' };
    header = items[headerId];
    header.style = JSON.stringify(style);
}
function addReadiness(procedure, body) {
    var check, ifStatement, test, variable;
    test = undefined;
    if (procedure.reads.length === 0) {
        throw new Error('Trigger without reads: ' + procedure.name);
    }
    for (variable of procedure.reads) {
        check = createEqualToUndefined(variable);
        if (test) {
            test = createOr(test, check);
        } else {
            test = check;
        }
    }
    ifStatement = createIf(test);
    ifStatement.consequent.body.push(createReturn(createBool(true)));
    body.unshift(ifStatement);
}
function addRectItem(items, type, left, top, width, height, text) {
    var bottom, id, item;
    id = makeId();
    item = {
        type: type,
        left: left,
        top: top,
        width: width,
        height: height,
        content: text,
        zIndex: nextId
    };
    items[id] = item;
    bottom = top + height;
    absBottom = Math.max(absBottom, bottom);
    return id;
}
function addToPlan(context, variable, output) {
    var ass, left, procName, reads, right;
    reads = context.varReads[variable];
    if (reads) {
        for (procName of reads) {
            if (!(procName in context.plan)) {
                context.plan[procName] = true;
                left = createIndexed(createIdentifier('_plan_'), createString(procName));
                right = createBool(true);
                ass = createAssignment(left, right);
                output.push(ass);
                gWrites++;
            }
        }
    }
}
function addToProcGraph(context, procedure) {
    var existing, procName, variable, writer;
    procName = context.name + '.' + procedure.name;
    if (procedure.readWrites.length > 0) {
        throw new Error('Simultaneous reading and writing to a shared variable is not allowed: ' + procName);
    }
    if (procedure.type === 'private' && (procedure.reads.length > 0 || procedure.writes.length > 0)) {
        throw new Error('A private function cannot read and write to shared variables: ' + procName);
    }
    for (variable of procedure.reads) {
        multiAdd(context.varReads, variable, procedure.name);
    }
    for (variable of procedure.writes) {
        existing = context.varWrites[variable];
        if (existing) {
            writer = context.procs[existing];
            if (!(procedure.type === 'method' && writer.type === 'method')) {
                throw new Error('Only one function can write to a shared variable: ' + procName + ' and ' + context.name + '.' + existing);
            }
        } else {
            context.varWrites[variable] = procedure.name;
        }
    }
}
function build(moduleName, classes, options) {
    var body, cls, diagrams, imports, mod, models, name, processed, program;
    imports = collectImports(classes);
    program = createProgram();
    mod = buildModuleFunction(moduleName, imports);
    body = mod.body.body;
    program.body.push(mod);
    models = [];
    diagrams = [];
    for (name in classes) {
        cls = classes[name];
        processed = processClass(cls);
        models.push(processed.model);
        diagrams.push(processed.diagram);
        body.push(processed.ast);
        exportClass(body, cls.name);
    }
    returnUnit(body);
    if (options.format === 'commonjs') {
        addExports(program.body, [moduleName]);
    }
    return {
        ast: program,
        models: models,
        diagrams: diagrams
    };
}
function buildCallGraph(parent, property, node, astContext) {
    if (node.type === 'CallExpression' && node.callee.type === 'Identifier') {
        multiAdd(astContext.callGraph, node.callee.name, astContext.name);
    }
}
function buildClassDiagram(context) {
    var diagram, method, methodName, methods;
    nextId = 1;
    absBottom = 0;
    diagram = {
        name: context.name,
        type: 'free',
        items: {}
    };
    methods = context.methods.map(method => method.name);
    methods.sort();
    addHeader(diagram.items, diagram.name);
    for (methodName of methods) {
        method = context.procs[methodName];
        renderMethod(context, diagram.items, method);
    }
    return diagram;
}
function buildModuleFunction(moduleName, imports) {
    var fun, imp, unit;
    fun = createFunction(moduleName);
    fun.params.push(createIdentifier('runtime'));
    for (imp of imports) {
        fun.params.push(createIdentifier(imp));
    }
    unit = createDeclaration('unit', createObjectExpression());
    fun.body.body.push(unit);
    return fun;
}
function buildStructure(manifest, output) {
    var context;
    context = {
        counter: 1,
        output: output
    };
    addChildrenToStructure(context, manifest, 'self');
}
function calculateItemWidth(text) {
    var length, width;
    length = text.length;
    width = length * 10 + 20;
    return Math.ceil(width / 10) * 10;
}
function checkForCycles(context, variable, stack) {
    var outputVariable, proc, reader, readers;
    if (stack.indexOf(variable) === -1) {
        stack.push(variable);
        readers = context.varReads[variable];
        if (readers) {
            for (reader of readers) {
                proc = context.procs[reader];
                for (outputVariable of proc.writes) {
                    checkForCycles(context, outputVariable, stack.slice());
                }
            }
        }
    } else {
        throw new Error('Dependency loop in shared variables: ' + context.name + '.' + variable);
    }
}
function checkVariableIsWritten(context, manifest, variable) {
    if (context.varWrites[variable]) {
        return true;
    } else {
        if (variable === 'children' && manifest.children) {
            return true;
        } else {
            if (manifest.events && !(manifest.events.indexOf(variable) === -1)) {
                return true;
            } else {
                if (manifest.named.indexOf(variable) === -1) {
                    return false;
                } else {
                    return true;
                }
            }
        }
    }
}
function clone(obj) {
    var copy;
    copy = {};
    Object.assign(copy, obj);
    return copy;
}
function collectImports(classes) {
    var cls, imp, imports, manImports, name;
    imports = {};
    for (name in classes) {
        cls = classes[name];
        manImports = cls.manifest.imports;
        if (manImports) {
            for (imp of manImports) {
                imports[imp] = true;
            }
        }
    }
    return getSortedKeys(imports);
}
function compareByRank(context, leftName, rightName) {
    var left, right;
    left = context.procs[leftName];
    right = context.procs[rightName];
    return left.rank - right.rank;
}
function createArray() {
    return {
        'type': 'ArrayExpression',
        'elements': []
    };
}
function createAssignment(left, right) {
    return {
        type: 'ExpressionStatement',
        expression: {
            type: 'AssignmentExpression',
            operator: '=',
            left: left,
            right: right
        }
    };
}
function createAsyncCall(callee, argNames) {
    return {
        type: 'ExpressionStatement',
        expression: {
            type: 'AwaitExpression',
            argument: createCallExp(callee, argNames)
        }
    };
}
function createAsyncPCall(argument) {
    return {
        type: 'ExpressionStatement',
        expression: {
            type: 'AwaitExpression',
            argument: argument
        }
    };
}
function createBinary(operator, left, right) {
    return {
        type: 'BinaryExpression',
        operator: operator,
        left: left,
        right: right
    };
}
function createBool(value) {
    return {
        type: 'Literal',
        value: value,
        raw: '"' + value + '"'
    };
}
function createCall(callee, argNames) {
    return {
        type: 'ExpressionStatement',
        expression: createCallExp(callee, argNames)
    };
}
function createCallExp(callee, argNames) {
    return {
        type: 'CallExpression',
        callee: callee,
        arguments: argNames.map(tryCreateIdentifier)
    };
}
function createDeclaration(variable, value) {
    return {
        type: 'VariableDeclaration',
        kind: 'var',
        declarations: [{
                type: 'VariableDeclarator',
                id: createIdentifier(variable),
                init: value
            }]
    };
}
function createEqualToUndefined(name) {
    return createBinary('===', createSelfie(name), createIdentifier('undefined'));
}
function createFunction(name) {
    return {
        'type': 'FunctionDeclaration',
        'id': {
            'type': 'Identifier',
            'name': name
        },
        'params': [],
        'body': {
            'type': 'BlockStatement',
            'body': []
        },
        'generator': false,
        'expression': false,
        'async': false
    };
}
function createIdentifier(name) {
    return {
        'type': 'Identifier',
        'name': name
    };
}
function createIf(test) {
    return {
        type: 'IfStatement',
        test: test,
        consequent: {
            type: 'BlockStatement',
            body: []
        },
        alternate: null
    };
}
function createIndexed(obj, key) {
    return {
        type: 'MemberExpression',
        computed: true,
        object: obj,
        property: key
    };
}
function createLiteral(value) {
    return {
        'type': 'Literal',
        'value': value,
        'raw': JSON.stringify(value)
    };
}
function createMember(objName, propName) {
    return {
        type: 'MemberExpression',
        computed: false,
        object: {
            type: 'Identifier',
            name: objName
        },
        property: {
            type: 'Identifier',
            name: propName
        }
    };
}
function createMemberExpression(object, property) {
    return {
        type: 'MemberExpression',
        computed: false,
        object: object,
        property: property
    };
}
function createNumber(number) {
    return {
        type: 'Literal',
        value: number,
        raw: number.toString()
    };
}
function createObjectExpression() {
    return {
        type: 'ObjectExpression',
        properties: []
    };
}
function createObjectLiteral(obj) {
    var arr, item, key, result, value, valueAst;
    if (typeof obj === 'object' && obj) {
        if (Array.isArray(obj)) {
            arr = createArray();
            for (item of obj) {
                valueAst = createObjectLiteral(value);
                arr.elements.push(valueAst);
            }
            return arr;
        } else {
            result = createObjectExpression();
            for (key in obj) {
                value = obj[key];
                valueAst = createObjectLiteral(value);
                result.properties.push(createProperty(key, valueAst));
            }
            return result;
        }
    } else {
        return createLiteral(obj);
    }
}
function createOr(left, right) {
    return createBinary('||', left, right);
}
function createProgram() {
    return {
        'type': 'Program',
        'body': []
    };
}
function createProperty(name, value) {
    return {
        type: 'Property',
        key: createIdentifier(name),
        computed: false,
        value: value,
        kind: 'init',
        method: false,
        shorthand: false
    };
}
function createReturn(argument) {
    return {
        type: 'ReturnStatement',
        argument: argument
    };
}
function createSelfie(name) {
    return {
        'type': 'MemberExpression',
        'computed': false,
        'object': {
            'type': 'Identifier',
            'name': 'self'
        },
        'property': {
            'type': 'Identifier',
            'name': name
        }
    };
}
function createString(literal) {
    return {
        type: 'Literal',
        value: literal,
        raw: '"' + literal + '"'
    };
}
function declareTriggers(context, body) {
    var decl, name, proc, prop, trigger, triggers;
    if (!(context.triggers.length === 0)) {
        triggers = createObjectExpression();
        for (trigger of context.triggers) {
            name = trigger.name;
            proc = context.procs[name];
            trigger = createObjectExpression();
            trigger.properties.push(createProperty('fun', createIdentifier(name)));
            trigger.properties.push(createProperty('rank', createNumber(proc.rank)));
            prop = createProperty(name, trigger);
            triggers.properties.push(prop);
        }
        decl = createDeclaration('_triggers_', triggers);
        body.unshift(decl);
    }
}
function detectWrite(statement) {
    var expr, left, name;
    if (statement.type === 'ExpressionStatement') {
        expr = statement.expression;
        if (expr.type === 'AssignmentExpression') {
            left = expr.left;
            name = getSelfVariable(left);
            if (name) {
                return name;
            } else {
                return undefined;
            }
        } else {
            return undefined;
        }
    } else {
        return undefined;
    }
}
function exportClass(body, name) {
    body.push(createAssignment(createMember('unit', name), createIdentifier(name)));
}
function exportMethods(context, body) {
    var name, names;
    names = context.methods.map(method => method.name);
    names.sort();
    for (name of names) {
        body.push(createAssignment(createSelfie(name), createIdentifier(name)));
    }
}
function findAsyncTriggers(procs, procedure) {
    var as, dep, name;
    for (name of procedure.dependants) {
        dep = procs[name];
        if (dep.isAsync) {
            return true;
        }
        as = findAsyncTriggers(procs, dep);
        if (as) {
            return true;
        }
    }
    return false;
}
function findMethodsFromEvents(manifest, output) {
    var _collection_2, child, event, handler;
    if (manifest.children) {
        for (child of manifest.children) {
            if (child.name) {
                output.named.push(child.name);
            }
            if (child.events) {
                _collection_2 = child.events;
                for (event in _collection_2) {
                    handler = _collection_2[event];
                    if (output.methods.indexOf(handler) === -1) {
                        output.methods.push(handler);
                    }
                }
            }
            findMethodsFromEvents(child, output);
        }
    }
}
function findReads(parent, property, node, astContext) {
    var _selectValue_2, name, operation;
    name = getSelfVariable(node);
    if (name) {
        operation = 'read';
        _selectValue_2 = parent.type;
        if (_selectValue_2 === 'AssignmentExpression') {
            if (property === 'left') {
                if (parent.operator === '=') {
                    operation = 'write';
                } else {
                    operation = 'readwrite';
                }
            }
        } else {
            if (_selectValue_2 === 'UpdateExpression') {
                operation = 'readwrite';
            } else {
                if (_selectValue_2 === 'VariableDeclarator') {
                    if (property === 'id') {
                        operation = 'none';
                    }
                } else {
                    if (_selectValue_2 === 'MemberExpression') {
                        if (!(property === 'object' || property === 'property' && parent.computed)) {
                            operation = 'none';
                        }
                    } else {
                        if (!(_selectValue_2 === 'BinaryExpression' || _selectValue_2 === 'ArrayExpression' || _selectValue_2 === 'UnaryExpression' || _selectValue_2 === 'CallExpression' || (_selectValue_2 === 'NewExpression' || _selectValue_2 === 'Property'))) {
                            operation = 'none';
                        }
                    }
                }
            }
        }
        if (operation === 'read') {
            astContext.reads[name] = true;
            astContext.variables[name] = true;
        } else {
            if (operation === 'write') {
                astContext.writes[name] = true;
                astContext.variables[name] = true;
            } else {
                if (operation === 'readwrite') {
                    astContext.readWrites[name] = true;
                    astContext.variables[name] = true;
                }
            }
        }
    }
}
function findTriggers(context, method) {
    var dependants, dependencies, procName, producer, ptype, reads, variable;
    dependants = {};
    for (variable of method.writes) {
        reads = context.varReads[variable];
        if (reads) {
            for (procName of reads) {
                ptype = context.procs[procName].type;
                if (ptype === 'trigger') {
                    dependants[procName] = true;
                }
            }
        }
    }
    method.dependants = getSortedKeys(dependants);
    dependencies = {};
    for (variable of method.reads) {
        producer = context.varWrites[variable];
        dependencies[producer] = true;
    }
    method.dependencies = getSortedKeys(dependencies);
}
function getDeps(context, node) {
    return node.dependants;
}
function getFunctionsForMethod(context, methodName) {
    var funNames, functions;
    funNames = {};
    traverseFunctions(context, methodName, funNames);
    functions = Object.keys(funNames);
    functions.sort((left, right) => compareByRank(context, left, right));
    return functions;
}
function getParams(fun) {
    var args;
    args = fun.params.filter(par => par.type === 'Identifier').map(par => par.name);
    return args;
}
function getSelfVariable(node) {
    var obj, prop;
    if (node.type === 'MemberExpression' && node.computed === false) {
        obj = node.object;
        prop = node.property;
        if (obj.type === 'Identifier' && obj.name === 'self' && prop.type === 'Identifier') {
            return prop.name;
        } else {
            return undefined;
        }
    } else {
        return undefined;
    }
}
function getSortedKeys(obj) {
    return Object.keys(obj).toSorted();
}
function handleConstructor(context, ctr, cls) {
    var arg, args;
    args = getParams(ctr);
    for (arg of args) {
        cls.params.push(createIdentifier(arg));
        context.variables[arg] = true;
    }
}
function isFunction(node) {
    return node.type === 'FunctionDeclaration';
}
function isMethod(bucket, funName) {
    if (bucket.manifest.methods.indexOf(funName) === -1) {
        if (funName === 'ctr') {
            return true;
        } else {
            return false;
        }
    } else {
        return true;
    }
}
function makeChildVar(context) {
    var name;
    name = '_child' + context.counter;
    context.counter++;
    return name;
}
function makeId() {
    var id;
    id = nextId.toString();
    nextId++;
    return id;
}
function multiAdd(dict, key, value) {
    var values;
    values = dict[key];
    if (values) {
        if (values.indexOf(value) === -1) {
            values.push(value);
        }
    } else {
        values = [value];
        dict[key] = values;
    }
}
function normalizeManifest(manifest) {
    if (!manifest.imports) {
        manifest.imports = [];
    }
    if (!manifest.events) {
        manifest.events = [];
    }
    if (!manifest.methods) {
        manifest.methods = [];
    }
    manifest.named = [];
}
function planTriggers(parent, property, node, astContext) {
    var body, context, copy, statement, statement2, variable;
    if (node.type === 'BlockStatement') {
        context = {
            plan: clone(astContext.plan),
            variables: astContext.variables,
            varReads: astContext.varReads
        };
        body = node.body;
        copy = [];
        for (statement of body) {
            variable = detectWrite(statement);
            if (variable && variable in context.variables) {
                addToPlan(context, variable, copy);
            }
            statement2 = rewriteAst(node, 'body', statement, planTriggers, context);
            copy.push(statement2);
        }
        node.body = copy;
        return node;
    } else {
        return undefined;
    }
}
function processClass(bucket) {
    var _, _collection_11, _collection_14, _collection_2, _collection_5, _collection_8, cls, clsBody, context, diagram, fun, funName, inputBody, model, name, node, proc, procedure, procs, variable;
    normalizeManifest(bucket.manifest);
    cls = createFunction(bucket.name);
    clsBody = cls.body.body;
    name = bucket.name;
    context = {
        name: name,
        functions: {},
        procs: {},
        varReads: {},
        varWrites: {},
        methods: [],
        triggers: [],
        variables: {},
        methodNames: {},
        callGraph: {}
    };
    findMethodsFromEvents(bucket.manifest, bucket.manifest);
    inputBody = bucket.ast.body;
    for (node of inputBody) {
        scanMember(context, node, cls);
    }
    procs = {};
    _collection_2 = context.functions;
    for (funName in _collection_2) {
        fun = _collection_2[funName];
        if (isMethod(bucket, funName)) {
            proc = scanReadWrites(context, 'method', fun);
            context.methods.push(proc);
        } else {
            if (funName in context.callGraph) {
                proc = scanReadWrites(context, 'private', fun);
            } else {
                proc = scanReadWrites(context, 'trigger', fun);
                context.triggers.push(proc);
            }
        }
        context.procs[funName] = proc;
    }
    _collection_5 = context.procs;
    for (funName in _collection_5) {
        procedure = _collection_5[funName];
        addToProcGraph(context, procedure);
    }
    _collection_8 = context.variables;
    for (variable in _collection_8) {
        _ = _collection_8[variable];
        if (!checkVariableIsWritten(context, bucket.manifest, variable)) {
            throw new Error('No function writes to the shared variable: ' + context.name + '.' + variable);
        }
        checkForCycles(context, variable, []);
    }
    _collection_14 = context.procs;
    for (funName in _collection_14) {
        procedure = _collection_14[funName];
        findTriggers(context, procedure);
    }
    sortTriggers(context);
    clsBody.push(createDeclaration('self', createObjectExpression()));
    declareTriggers(context, clsBody);
    addFunctions(context, clsBody);
    _collection_11 = context.procs;
    for (funName in _collection_11) {
        procedure = _collection_11[funName];
        if (!(procedure.type === 'private')) {
            rewriteProcedure(context, procedure);
        }
    }
    addCtrCall(context, cls);
    buildStructure(bucket.manifest, clsBody);
    exportMethods(context, clsBody);
    returnSelf(clsBody);
    diagram = buildClassDiagram(context);
    model = {
        name: name,
        variables: getSortedKeys(context.variables),
        methods: context.methods,
        triggers: context.triggers,
        callGraph: context.callGraph,
        varReads: context.varReads,
        varWrites: context.varWrites
    };
    return {
        ast: cls,
        model: model,
        diagram: diagram
    };
}
function renderDependencies(items, names, left, top) {
    var id, ids, name, right, width, y;
    ids = [];
    right = left;
    y = top;
    width = 0;
    for (name of names) {
        width = Math.max(width, calculateItemWidth(name));
    }
    for (name of names) {
        id = addRectItem(items, 'rectangle', left, y, width, iconHeight, name);
        ids.push(id);
        right = Math.max(right, left + width);
        y += iconHeight + verticalSpace;
    }
    return {
        ids: ids,
        right: right
    };
}
function renderFunction(context, items, name, left, top) {
    var depId, depInfo, funId, funItem, funRight, left2, proc, right;
    proc = context.procs[name];
    funId = addRectItem(items, 'rounded', left, top, calculateItemWidth(name), iconHeight, name);
    funItem = items[funId];
    funItem.aux = 10;
    if (!(proc.reads.length === 0 || proc.type === 'method')) {
        depInfo = renderDependencies(items, proc.reads, left, top);
        for (depId of depInfo.ids) {
            addArrow(items, depId, funId);
        }
        funItem.left = depInfo.right + horizontalSpace * 2;
    }
    funRight = funItem.left + funItem.width;
    if (proc.writes.length === 0) {
        right = funRight;
    } else {
        left2 = funRight + horizontalSpace * 2;
        depInfo = renderDependencies(items, proc.writes, left2, top);
        for (depId of depInfo.ids) {
            addArrow(items, funId, depId);
        }
        right = depInfo.right;
    }
    return right;
}
function renderMethod(context, items, method) {
    var functions, leftX, name, topY;
    functions = getFunctionsForMethod(context, method.name);
    leftX = 0;
    topY = absBottom + verticalSpace;
    for (name of functions) {
        leftX = renderFunction(context, items, name, leftX, topY);
        leftX += horizontalSpace;
    }
}
function returnSelf(body) {
    body.push(createReturn(createIdentifier('self')));
}
function returnUnit(body) {
    body.push(createReturn(createIdentifier('unit')));
}
function rewriteAst(parent, property, node, visitor, data) {
    var array2, copy, item, name, value, value2;
    if (node && typeof node === 'object' && typeof node.type === 'string') {
        copy = visitor(parent, property, node, data);
        if (copy) {
            return copy;
        } else {
            copy = {};
            for (name in node) {
                value = node[name];
                if (Array.isArray(value)) {
                    array2 = [];
                    for (item of value) {
                        value2 = rewriteAst(node, name, item, visitor, data);
                        array2.push(value2);
                    }
                    copy[name] = array2;
                } else {
                    value2 = rewriteAst(node, name, value, visitor, data);
                    copy[name] = value2;
                }
            }
            return copy;
        }
    } else {
        return node;
    }
}
function rewriteProcedure(context, procedure) {
    var _selectValue_2, astContext, body, fun, isAsync;
    fun = context.functions[procedure.name];
    body = fun.body.body;
    if (procedure.type === 'trigger') {
        addReadiness(procedure, body);
    }
    if (procedure.writes.length === 0 || context.triggers.length === 0) {
    } else {
        gWrites = 0;
        astContext = {
            plan: {},
            varReads: context.varReads,
            variables: context.variables
        };
        fun.body = rewriteAst({}, '', fun.body, planTriggers, astContext);
        body = fun.body.body;
        _selectValue_2 = procedure.type;
        if (_selectValue_2 === 'method') {
            if (gWrites) {
                body.unshift(createDeclaration('_plan_', createObjectExpression()));
            }
        } else {
            if (!(_selectValue_2 === 'trigger')) {
                throw new Error('Unexpected case value: ' + _selectValue_2);
            }
            fun.params.push(createIdentifier('_plan_'));
        }
        if (gWrites) {
            isAsync = findAsyncTriggers(context.procs, procedure);
            if (isAsync) {
                fun['async'] = true;
                body.push(createAsyncPCall(createCallExp(createMember('runtime', 'runTriggersAsync'), [
                    '_plan_',
                    '_triggers_'
                ])));
            } else {
                body.push(createCall(createMember('runtime', 'runTriggers'), [
                    '_plan_',
                    '_triggers_'
                ]));
            }
        }
    }
}
function scanMember(context, node, cls) {
    var astContext;
    if (isFunction(node)) {
        astContext = {
            name: node.id.name,
            callGraph: context.callGraph
        };
        traverseAst({}, '', node, buildCallGraph, astContext);
        if (node.id.name === 'ctr') {
            handleConstructor(context, node, cls);
        }
        context.functions[node.id.name] = node;
    } else {
        cls.body.body.push(node);
    }
}
function scanReadWrites(context, type, fun) {
    var astContext;
    astContext = {
        variables: context.variables,
        myWrites: {},
        reads: {},
        writes: {},
        readWrites: {}
    };
    traverseAst({}, '', fun, findReads, astContext);
    return {
        type: type,
        name: fun.id.name,
        isAsync: fun['async'] || false,
        dependants: [],
        dependencies: [],
        reads: getSortedKeys(astContext.reads),
        writes: getSortedKeys(astContext.writes),
        readWrites: getSortedKeys(astContext.readWrites)
    };
}
function sortTriggers(context) {
    var name, proc, rank, sorted;
    sorted = topologicalSort(context.procs, node => getDeps(context, node));
    sorted.reverse();
    rank = 1;
    for (name of sorted) {
        proc = context.procs[name];
        proc.rank = rank;
        rank++;
    }
}
function takeWritesFromArgs(context, fun, proc) {
    var name, param;
    for (param of fun.params) {
        if (param.type === 'Identifier') {
            name = param.name;
            context.variables[name] = true;
            proc.writes.push(name);
            fun.body.body.unshift(createAssignment(createSelfie(name), createIdentifier(param.name)));
        }
    }
    proc.writes.sort();
}
function topoVisit(context, id, node) {
    var dependencies, dependency, depid;
    if (id in context.visiting) {
        throw new Error('Circular dependency: ' + id);
    } else {
        if (!(id in context.visited)) {
            context.visiting[id] = true;
            dependencies = context.getDependencies(node);
            for (depid of dependencies) {
                dependency = context.graph[depid];
                topoVisit(context, depid, dependency);
            }
            delete context.visiting[id];
            context.visited[id] = true;
            context.result.push(id);
        }
    }
}
function topologicalSort(graph, getDependencies) {
    var context, id, node;
    context = {
        visiting: {},
        visited: {},
        result: [],
        graph: graph,
        getDependencies: getDependencies
    };
    for (id in graph) {
        node = graph[id];
        topoVisit(context, id, node);
    }
    return context.result;
}
function traverseAst(parent, property, node, visitor, data) {
    var item, name, stop, value;
    if (node && typeof node === 'object' && typeof node.type === 'string') {
        stop = visitor(parent, property, node, data);
        if (!stop) {
            for (name in node) {
                value = node[name];
                if (Array.isArray(value)) {
                    for (item of value) {
                        traverseAst(node, name, item, visitor, data);
                    }
                } else {
                    traverseAst(node, name, value, visitor, data);
                }
            }
        }
    }
}
function traverseFunctions(context, name, funNames) {
    var dependant, proc;
    if (!(name in funNames)) {
        funNames[name] = true;
        proc = context.procs[name];
        for (dependant of proc.dependants) {
            traverseFunctions(context, dependant, funNames);
        }
    }
}
function tryCreateIdentifier(obj) {
    if (typeof obj === 'string') {
        return createIdentifier(obj);
    } else {
        return obj;
    }
}
unit.build = build;
return unit;
}
if (typeof module !== "undefined" && module.exports) {
    module.exports = {
        jasia
    };
}
