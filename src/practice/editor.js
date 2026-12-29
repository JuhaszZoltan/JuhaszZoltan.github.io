// A kódszerkesztő (CodeMirror), az oldal színeivel.
import { closeBrackets, closeBracketsKeymap } from '@codemirror/autocomplete';
import { defaultKeymap, history, historyKeymap, indentWithTab } from '@codemirror/commands';
import { css } from '@codemirror/lang-css';
import { html } from '@codemirror/lang-html';
import { javascript } from '@codemirror/lang-javascript';
import { python } from '@codemirror/lang-python';
import { sql, SQLite } from '@codemirror/lang-sql';
import { csharp } from '@codemirror/legacy-modes/mode/clike';
import { StreamLanguage, bracketMatching, HighlightStyle, indentOnInput, indentUnit, syntaxHighlighting } from '@codemirror/language';
import { EditorState, Prec, StateEffect, StateField } from '@codemirror/state';
import { Decoration, EditorView, highlightActiveLineGutter, keymap, lineNumbers } from '@codemirror/view';
import { tags as t } from '@lezer/highlight';

const LANGUAGES = { python, csharp: () => StreamLanguage.define(csharp), js: javascript, page: javascript, html: () => html({ autoCloseTags: true }), css, sql: () => sql({ dialect: SQLite, upperCaseKeywords: true }) };
const colors = HighlightStyle.define([
  { tag: [t.keyword, t.bool, t.null, t.self, t.tagName, t.propertyName], color: 'var(--kw)' },
  { tag: [t.special(t.propertyName), t.definition(t.propertyName), t.variableName, t.operator, t.punctuation], color: 'inherit' },
  { tag: [t.string, t.special(t.string), t.regexp, t.escape, t.color], color: 'var(--str)' },
  { tag: [t.comment], color: 'var(--com)' },
  { tag: [t.className, t.typeName, t.attributeName, t.standard(t.name)], color: 'var(--typ)' },
]);
// JavaScriptben és Pythonban a mezőnév nem kulcsszó: ott maradjon szövegszínű.
const plainNames = HighlightStyle.define([{ tag: [t.propertyName, t.function(t.propertyName)], color: 'inherit' }]);

const markLine = StateEffect.define();
const marked = StateField.define({
  create: () => Decoration.none,
  update(value, change) {
    for (const effect of change.effects) {
      if (!effect.is(markLine)) continue;
      if (!effect.value || effect.value > change.state.doc.lines) return Decoration.none;
      return Decoration.set([Decoration.line({ class: 'bad-line' }).range(change.state.doc.line(effect.value).from)]);
    }
    return change.docChanged ? Decoration.none : value;
  },
  provide: (field) => EditorView.decorations.from(field),
});

export function createEditor(parent, { kind, code, label, keys, onChange }) {
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc: code,
      extensions: [
        lineNumbers(), highlightActiveLineGutter(), history(), indentOnInput(), bracketMatching(), closeBrackets(), marked,
        indentUnit.of(['python', 'csharp'].includes(kind) ? '    ' : '  '), EditorState.tabSize.of(4), EditorState.phrases.of({}),
        Prec.highest(keymap.of(keys)), keymap.of([...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, indentWithTab]),
        LANGUAGES[kind](), ...(['js', 'page', 'python'].includes(kind) ? [syntaxHighlighting(plainNames)] : []), syntaxHighlighting(colors),
        EditorView.lineWrapping,
        EditorView.contentAttributes.of({ 'aria-label': label, autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false' }),
        EditorView.updateListener.of((update) => { if (update.docChanged) onChange(update.state.doc.toString()); }),
      ],
    }),
  });
  return {
    get code() { return view.state.doc.toString(); },
    set code(text) { view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: text } }); },
    mark: (line) => view.dispatch({ effects: markLine.of(line ?? 0) }),
    focus: () => view.focus(),
  };
}
