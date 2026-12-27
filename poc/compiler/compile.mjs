#!/usr/bin/env node
// HEM JSX compiler.
//   node compile.mjs src.jsx out.js [--runtime ./hem_dom.js]
// Transforms JSX into direct DOM-building calls with reactive thunks:
//   <span>{count()}</span>            -> h("span", null, () => (count()))
//   <tr class={active() ? "on" : ""}> -> h("tr", { class: () => (active() ? "on" : "") })
// Components run once; dynamic text/attrs become fine-grained bindings.
// <For each={expr}> wraps `each` as a getter; <Show when={expr}> wraps `when`;
// <Ctx.Provider> children are deferred into a thunk while context is active.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from '@babel/parser';
import _traverse from '@babel/traverse';
import _generate from '@babel/generator';
import * as t from '@babel/types';

const traverse = _traverse.default || _traverse;
const generate = _generate.default || _generate;

const args = process.argv.slice(2);
const flags = {};
const positional = [];
for (let i = 0; i < args.length; i++) {
  if (args[i] === '--runtime') flags.runtime = args[++i];
  else positional.push(args[i]);
}
const input = positional[0];
if (!input) {
  console.error('usage: node compile.mjs <in.jsx> [out.js] [--runtime ./hem_dom.js]');
  process.exit(2);
}
const output = positional[1] || input.replace(/\.jsx$/, '.gen.js');
const runtimeImport = flags.runtime || './hem_dom.js';

const src = fs.readFileSync(input, 'utf8');
const ast = parse(src, {
  sourceType: 'module',
  plugins: ['jsx', 'classProperties', 'optionalChaining'],
});

function cleanJSXText(raw) {
  if (!raw.includes('\n') && !raw.includes('\r')) {
    const s = raw.replace(/\t/g, ' ');
    return s.trim() === '' ? null : s;
  }
  const lines = raw.split(/\r\n|\n|\r/);
  const out = [];
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i].replace(/\t/g, ' ');
    if (i !== 0) line = line.replace(/^ +/, '');
    if (i !== lines.length - 1) line = line.replace(/ +$/, '');
    if (line) out.push(line);
  }
  return out.length ? out.join(' ') : null;
}

function isLowerOrDash(name) {
  return /^[a-z]/.test(name);
}

function jsxNameToString(node) {
  if (t.isJSXIdentifier(node)) return node.name;
  if (t.isJSXNamespacedName(node)) return node.namespace.name + ':' + node.name.name;
  return null;
}

function wrapArrow(expr) {
  return t.arrowFunctionExpression([], expr);
}

function isLiteralExpr(expr) {
  return (
    t.isStringLiteral(expr) || t.isNumericLiteral(expr) || t.isBooleanLiteral(expr) ||
    t.isNullLiteral(expr) || (t.isTemplateLiteral(expr) && expr.expressions.length === 0)
  );
}

function isFunctionExpr(expr) {
  return t.isArrowFunctionExpression(expr) || t.isFunctionExpression(expr);
}

// Expressions with no call are evaluated once at component setup (static props
// like item.id/name); calls mark reactive reads like count()/item.price().
function containsCall(node) {
  if (!node || typeof node !== 'object') return false;
  if (
    node.type === 'CallExpression' || node.type === 'OptionalCallExpression' ||
    node.type === 'TaggedTemplateExpression' || node.type === 'NewExpression'
  ) return true;
  const keys = t.VISITOR_KEYS[node.type] || [];
  for (let i = 0; i < keys.length; i++) {
    const v = node[keys[i]];
    if (Array.isArray(v)) {
      for (let j = 0; j < v.length; j++) if (v[j] && containsCall(v[j])) return true;
    } else if (v && containsCall(v)) return true;
  }
  return false;
}

function attrName(node) {
  if (t.isJSXIdentifier(node)) return node.name;
  if (t.isJSXNamespacedName(node)) return node.namespace.name + ':' + node.name.name;
  return null;
}

function isEventName(name) {
  return /^on[A-Z]/.test(name) || name.startsWith('on:');
}

function buildTag(node) {
  if (t.isJSXIdentifier(node)) {
    if (isLowerOrDash(node.name)) return { expr: t.stringLiteral(node.name), kind: 'dom', name: node.name };
    return { expr: t.identifier(node.name), kind: 'component', name: node.name };
  }
  if (t.isJSXMemberExpression(node)) {
    const obj = buildTagExpr(node.object);
    const prop = t.identifier(node.property.name);
    const expr = t.memberExpression(obj, prop);
    const isProvider = node.property.name === 'Provider';
    return { expr, kind: isProvider ? 'provider' : 'component', name: node.property.name };
  }
  throw new Error('hem compiler: unsupported JSX tag');
}

function buildTagExpr(node) {
  if (t.isJSXIdentifier(node)) return t.identifier(node.name);
  if (t.isJSXMemberExpression(node)) return t.memberExpression(buildTagExpr(node.object), t.identifier(node.property.name));
  throw new Error('hem compiler: unsupported tag expression');
}

function transformAttrs(attrs, info) {
  if (!attrs || attrs.length === 0) return null;
  const props = [];
  for (const a of attrs) {
    if (t.isJSXSpreadAttribute(a)) {
      props.push(t.spreadElement(a.argument));
      continue;
    }
    const name = attrName(a.name);
    if (!name) continue;
    let valueExpr;
    if (a.value === null || a.value === undefined) {
      valueExpr = t.booleanLiteral(true);
    } else if (t.isStringLiteral(a.value)) {
      valueExpr = t.stringLiteral(a.value.value);
    } else if (t.isJSXExpressionContainer(a.value)) {
      let expr = a.value.expression;
      if (t.isJSXEmptyExpression(expr)) continue;
      if (isEventName(name) || name === 'ref') {
        valueExpr = expr;
      } else if (info.name === 'For' && name === 'each' && info.kind === 'component') {
        valueExpr = wrapArrow(expr);
      } else if (info.name === 'Show' && name === 'when' && info.kind === 'component') {
        valueExpr = wrapArrow(expr);
      } else if (info.kind === 'dom') {
        valueExpr = isLiteralExpr(expr) || isFunctionExpr(expr) || !containsCall(expr) ? expr : wrapArrow(expr);
      } else {
        // Component props stay eager; components run once.
        valueExpr = expr;
      }
    } else if (t.isJSXElement(a.value) || t.isJSXFragment(a.value)) {
      valueExpr = a.value;
    } else {
      throw new Error('hem compiler: unsupported attribute value for ' + name);
    }
    const key = t.isValidIdentifier(name) ? t.identifier(name) : t.stringLiteral(name);
    props.push(t.objectProperty(key, valueExpr));
  }
  return t.objectExpression(props);
}

function transformChildren(children, info) {
  const out = [];
  for (const ch of children) {
    if (t.isJSXText(ch)) {
      const s = cleanJSXText(ch.value);
      if (s !== null) out.push(t.stringLiteral(s));
    } else if (t.isJSXExpressionContainer(ch)) {
      const expr = ch.expression;
      if (t.isJSXEmptyExpression(expr)) continue;
      if (info.kind === 'component' && info.name === 'For' && isFunctionExpr(expr)) {
        out.push(expr);
      } else if (isFunctionExpr(expr)) {
        out.push(expr); // reactive thunk or callback
      } else if (isLiteralExpr(expr) || !containsCall(expr)) {
        out.push(expr); // static literal/property child
      } else {
        out.push(wrapArrow(expr));
      }
    } else if (t.isJSXSpreadChild(ch)) {
      throw new Error('hem compiler: spread children not supported');
    } else {
      out.push(ch);
    }
  }
  return out;
}

let jsxFound = false;

traverse(ast, {
  JSXFragment: {
    exit(p) {
      jsxFound = true;
      const children = transformChildren(p.node.children, { kind: 'component', name: 'Fragment' });
      const call = t.callExpression(t.identifier('h'), [t.identifier('Fragment'), t.nullLiteral(), ...children]);
      p.replaceWith(call);
    },
  },
  JSXElement: {
    exit(p) {
      jsxFound = true;
      const node = p.node;
      const info = buildTag(node.openingElement.name);
      const props = transformAttrs(node.openingElement.attributes, info);
      if (info.kind === 'provider') {
        // Defer children until Provider pushes the context value.
        const kids = transformChildren(node.children, { kind: 'dom', name: 'div' });
        const thunk = t.arrowFunctionExpression([], t.arrayExpression(kids));
        const call = t.callExpression(t.identifier('h'), [info.expr, props || t.nullLiteral(), thunk]);
        p.replaceWith(call);
        return;
      }
      if (info.kind === 'component' && info.name === 'Show') {
        // Lazy children: only built the first time `when` becomes true.
        const kids = transformChildren(node.children, { kind: 'dom', name: 'div' });
        const thunk = t.arrowFunctionExpression([], t.arrayExpression(kids));
        const call = t.callExpression(t.identifier('h'), [info.expr, props || t.nullLiteral(), thunk]);
        p.replaceWith(call);
        return;
      }
      if (info.kind === 'component' && info.name === 'Portal') {
        const kids = transformChildren(node.children, { kind: 'dom', name: 'div' });
        const thunk = t.arrowFunctionExpression([], t.arrayExpression(kids));
        const call = t.callExpression(t.identifier('h'), [info.expr, props || t.nullLiteral(), thunk]);
        p.replaceWith(call);
        return;
      }
      const children = transformChildren(node.children, info);
      const call = t.callExpression(t.identifier('h'), [info.expr, props || t.nullLiteral(), ...children]);
      p.replaceWith(call);
    },
  },
});

if (jsxFound) {
  const stmt = t.importDeclaration(
    [t.importSpecifier(t.identifier('h'), t.identifier('h')), t.importSpecifier(t.identifier('Fragment'), t.identifier('Fragment'))],
    t.stringLiteral(runtimeImport)
  );
  ast.program.body.unshift(stmt);
}

const { code } = generate(ast, { jsescOption: { minimal: true }, comments: true }, src);
fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
fs.writeFileSync(output, code);
console.error(`hem compile: ${input} -> ${output}${jsxFound ? '' : ' (no JSX found)'}`);
