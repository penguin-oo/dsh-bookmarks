window.__ModuleLoader__.load({
	id: "dsh-bookmarks",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

// src/client/index.jsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(index_exports);
var import_react = require("react");
var import_react_dom = require("react-dom");
var import_dsh_client_ui_primitives = require("@deepseek-ai/dsh-client-ui-primitives");

// lib/schemas.js
var import_zod = require("zod");
var bookmarkItemSchema = import_zod.z.object({
  sessionId: import_zod.z.string().min(1).max(160),
  messageId: import_zod.z.string().min(1).max(160),
  note: import_zod.z.string().optional(),
  tags: import_zod.z.array(import_zod.z.string().min(1).max(32)),
  snippet: import_zod.z.string().max(8192),
  version: import_zod.z.string().uuid(),
  createdAt: import_zod.z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER),
  updatedAt: import_zod.z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER)
}).refine((item) => item.updatedAt >= item.createdAt, {
  path: ["updatedAt"],
  message: "bookmarks: updatedAt must not precede createdAt"
});
var bookmarkPutRequestSchema = import_zod.z.object({
  sessionId: import_zod.z.string().min(1).max(160),
  messageId: import_zod.z.string().min(1).max(160),
  note: import_zod.z.string().optional(),
  tags: import_zod.z.array(import_zod.z.string()).optional(),
  ifVersion: import_zod.z.union([import_zod.z.null(), import_zod.z.string()])
});
var bookmarkDeleteRequestSchema = import_zod.z.object({
  sessionId: import_zod.z.string().min(1).max(160),
  messageId: import_zod.z.string().min(1).max(160),
  ifVersion: import_zod.z.string()
});
var bookmarkListValueSchema = import_zod.z.object({
  items: import_zod.z.array(bookmarkItemSchema)
});
var bookmarkPutValueSchema = bookmarkItemSchema;
var bookmarkDeleteValueSchema = import_zod.z.object({
  absent: import_zod.z.literal(true)
});
var versionConflictSchema = import_zod.z.object({
  code: import_zod.z.literal("version-conflict"),
  current: import_zod.z.union([import_zod.z.null(), bookmarkItemSchema])
});
var sessionNotFoundSchema = import_zod.z.object({
  code: import_zod.z.literal("session-not-found"),
  sessionId: import_zod.z.string()
});
var targetNotFoundSchema = import_zod.z.object({
  code: import_zod.z.literal("target-not-found"),
  sessionId: import_zod.z.string(),
  messageId: import_zod.z.string()
});
var noteBlankSchema = import_zod.z.object({ code: import_zod.z.literal("note-blank") });
var noteTooLargeSchema = import_zod.z.object({
  code: import_zod.z.literal("note-too-large"),
  maxBytes: import_zod.z.number(),
  actualBytes: import_zod.z.number()
});
var tagsInvalidSchema = import_zod.z.object({
  code: import_zod.z.literal("tags-invalid"),
  message: import_zod.z.string()
});
var internalFailureSchema = import_zod.z.object({
  code: import_zod.z.string(),
  message: import_zod.z.string().optional(),
  details: import_zod.z.record(import_zod.z.string(), import_zod.z.unknown()).optional()
});
var success = (value) => import_zod.z.object({ ok: import_zod.z.literal(true), value });
var failureOf = (...branches) => import_zod.z.object({
  ok: import_zod.z.literal(false),
  error: import_zod.z.union([...branches, internalFailureSchema])
});
var bookmarkListResultSchema = import_zod.z.union([
  success(bookmarkListValueSchema),
  failureOf()
]);
var bookmarkPutResultSchema = import_zod.z.union([
  success(bookmarkPutValueSchema),
  failureOf(
    versionConflictSchema,
    sessionNotFoundSchema,
    targetNotFoundSchema,
    noteBlankSchema,
    noteTooLargeSchema,
    tagsInvalidSchema
  )
]);
var bookmarkDeleteResultSchema = import_zod.z.union([
  success(bookmarkDeleteValueSchema),
  failureOf(versionConflictSchema)
]);

// lib/typert.remote-client.js
var bookmarkListResultSchema$value;
var bookmarkListResultSchema$create = () => bookmarkListResultSchema$value ?? (bookmarkListResultSchema$value = bookmarkListResultSchema);
var bookmarkPutRequestSchema$value;
var bookmarkPutRequestSchema$create = () => bookmarkPutRequestSchema$value ?? (bookmarkPutRequestSchema$value = bookmarkPutRequestSchema);
var bookmarkPutResultSchema$value;
var bookmarkPutResultSchema$create = () => bookmarkPutResultSchema$value ?? (bookmarkPutResultSchema$value = bookmarkPutResultSchema);
var bookmarkDeleteRequestSchema$value;
var bookmarkDeleteRequestSchema$create = () => bookmarkDeleteRequestSchema$value ?? (bookmarkDeleteRequestSchema$value = bookmarkDeleteRequestSchema);
var bookmarkDeleteResultSchema$value;
var bookmarkDeleteResultSchema$create = () => bookmarkDeleteResultSchema$value ?? (bookmarkDeleteResultSchema$value = bookmarkDeleteResultSchema);
var PACKAGE = "dsh-bookmarks";
var TYPERT_REMOTE = {
  package: PACKAGE,
  descriptors: [
    {
      id: `${PACKAGE}#bookmarks/list`,
      service: "bookmarks",
      namespace: "bookmarks",
      method: "list",
      invocation: { kind: "direct" },
      parameters: [],
      result: {
        mode: "strict",
        typeSymbol: `${PACKAGE}#BookmarkListResult`,
        create: bookmarkListResultSchema$create
      },
      sourceLocation: { file: "lib/index.js", line: 1, column: 1 }
    },
    {
      id: `${PACKAGE}#bookmarks/put`,
      service: "bookmarks",
      namespace: "bookmarks",
      method: "put",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "request",
          wire: "request",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: `${PACKAGE}#BookmarkPutRequest`,
            create: bookmarkPutRequestSchema$create
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: `${PACKAGE}#BookmarkPutResult`,
        create: bookmarkPutResultSchema$create
      },
      sourceLocation: { file: "lib/index.js", line: 1, column: 1 }
    },
    {
      id: `${PACKAGE}#bookmarks/delete`,
      service: "bookmarks",
      namespace: "bookmarks",
      method: "delete",
      invocation: { kind: "direct" },
      parameters: [
        {
          name: "request",
          wire: "request",
          source: "json",
          codec: {
            mode: "strict",
            typeSymbol: `${PACKAGE}#BookmarkDeleteRequest`,
            create: bookmarkDeleteRequestSchema$create
          }
        }
      ],
      result: {
        mode: "strict",
        typeSymbol: `${PACKAGE}#BookmarkDeleteResult`,
        create: bookmarkDeleteResultSchema$create
      },
      sourceLocation: { file: "lib/index.js", line: 1, column: 1 }
    }
  ]
};

// src/client/jump.js
async function loadBookmarkTarget({ session, eventSource }, messageId, signal) {
  for (; ; ) {
    signal.throwIfAborted();
    const { entries, hasMore } = eventSource.getSnapshot();
    if (entries.some(({ event }) => event.type === "assistant/message" && event.surfaceOp === "append" && event.data.message.id === messageId)) return true;
    if (!hasMore) return false;
    if (session.getSnapshot().loadingOlder) {
      const settled = await waitFor(() => !session.getSnapshot().loadingOlder, signal, 15e3);
      if (!settled) throw new Error("History loading timed out");
      continue;
    }
    await session.loadOlder();
    const next = eventSource.getSnapshot();
    if (next.hasMore && next.entries[0]?.event.seq === entries[0]?.event.seq)
      throw new Error("Could not load older history");
  }
}
async function waitFor(read, signal, timeout = 5e3) {
  const deadline = performance.now() + timeout;
  for (; ; ) {
    signal.throwIfAborted();
    const result = read();
    if (result || performance.now() >= deadline) return result;
    await new Promise((resolve) => setTimeout(resolve, 40));
  }
}
async function jumpToBookmark(ctx, { sessionId, messageId }, signal) {
  signal.throwIfAborted();
  const sessions = ctx.sessions;
  const workspace = ctx.get("uiWorkspace");
  if (typeof workspace?.openSession === "function") workspace.openSession(sessionId);
  else await sessions.open(sessionId);
  const sessionSelector = `[data-dshbm-session="${CSS.escape(sessionId)}"]`;
  const replySelector = `${sessionSelector}[data-dshbm-message="${CSS.escape(messageId)}"]`;
  if (typeof sessions.using === "function") {
    const found = await sessions.using(sessionId, { source: "bookmarks", signal }, async ({ binding }) => {
      const state = binding.session.getSnapshot();
      if (state.openState !== "open" || state.removed) throw new Error(state.openError?.message ?? "Could not open session");
      return loadBookmarkTarget(binding, messageId, signal);
    });
    if (!found) return false;
  }
  const surface = await waitFor(() => document.querySelector(replySelector) ?? document.querySelector(`[data-dshbm-header]${sessionSelector}`), signal);
  if (!surface) throw new Error("Could not display session");
  const header = surface.closest('[data-slot="conversation.session.header"]');
  header?.querySelector('[data-conversation-tabs] [role="tab"][aria-selected="false"]:first-child')?.click();
  const action = await waitFor(() => document.querySelector(replySelector), signal);
  if (!action) return false;
  const chat = ctx.get("uiConversation")?.binding(sessionId).target?.("chat").getSnapshot();
  const node = chat?.nodes?.values?.().find((candidate) => candidate.kind === "assistant-step" && candidate.data.finalNode?.messageId === messageId);
  const flow = action.closest("[data-chat-flow]");
  const reply = node && flow?.querySelector(`[data-chat-node-key="${CSS.escape(node.key)}"]:not([data-turn-process-hidden]):not([hidden] *)`);
  const target = reply || action.closest("[data-turn-tail]") || action;
  target.classList.add("dshbm_landing");
  target.scrollIntoView({ block: "start", inline: "nearest", behavior: "instant" });
  setTimeout(() => target.classList.remove("dshbm_landing"), 1800);
  return true;
}

// src/client/index.jsx
var import_jsx_runtime = require("react/jsx-runtime");
var cssText = `
.dshbm_action{width:28px;height:28px;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;border-radius:28px;justify-content:center;align-items:center;padding:6px;display:inline-flex}
.dshbm_action:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
.dshbm_action:disabled{cursor:default;opacity:.4}
.dshbm_action[data-active]{color:#4d6bfe}
.dshbm_landing{scroll-margin-block-start:64px;outline:2px solid #4d6bfe;outline-offset:3px;border-radius:6px}
.dshbm_editor{display:flex;flex-direction:column;gap:12px;min-width:0}
.dshbm_editorActions{display:flex;justify-content:flex-end;flex-wrap:wrap;gap:8px}
.dshbm_editorDialog{width:min(440px,100%);max-height:100%;overflow-y:auto}
.dshbm_field{box-sizing:border-box;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);width:100%;min-width:0;max-width:100%;color:var(--dsw-alias-label-primary);font:inherit;resize:vertical;border-radius:8px;padding:8px 10px;font-size:13px}
.dshbm_field:focus{outline:1px solid #4d6bfe}
.dshbm_btn{cursor:pointer;border:none;border-radius:14px;height:28px;padding:0 10px;font-size:13px}
.dshbm_btn:disabled{cursor:default;opacity:.4}
.dshbm_save{background:#4d6bfe;color:#fff}
.dshbm_save:hover{background:#3a56e4}
.dshbm_cancel{color:var(--dsw-alias-label-secondary);background:0 0}
.dshbm_cancel:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
.dshbm_danger{color:var(--dsw-alias-label-secondary);background:0 0}
.dshbm_danger:hover{background:var(--dsw-alias-bg-layer-1);color:#e5484d}
.dshbm_failure{color:var(--dsw-alias-label-secondary);padding-left:4px;font-size:13px;line-height:28px}
.dshbm_footerAction{position:relative;color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;border-radius:8px;padding:6px;display:inline-flex;align-items:center;gap:6px}
.dshbm_footerLabel{font-size:13px}
.dshbm_footerAction:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
.dshbm_badge{display:none}
.dshbm_overlay{position:fixed;inset:var(--dsh-frame-chrome-top,0px) 0 0;z-index:1000;display:flex;flex-direction:column;overflow:hidden;background:var(--dsw-alias-bg-base);pointer-events:auto;color:var(--dsw-alias-label-primary);-webkit-app-region:no-drag}
/* Themes cap ordinary dialogs; this full-window surface must fill its inset. */
.dshbm_overlay[role="dialog"]{max-width:none!important;max-height:none!important}
.dshbm_overlay *{box-sizing:border-box}
.dshbm_head{flex:none;display:flex;align-items:center;gap:10px;padding:16px 24px;background:var(--dsw-alias-bg-layer-1);border-bottom:1px solid var(--dsw-alias-border-l2)}
html[data-platform='darwin']:not([data-fullscreen]) .dshbm_head{padding-top:calc(16px + var(--dsh-frame-top-clearance,48px))}
.dshbm_back{display:inline-flex;align-items:center;gap:4px;cursor:pointer;background:0 0;border:none;border-radius:8px;padding:5px 10px 5px 6px;color:var(--dsw-alias-label-secondary);font-size:13px;font-family:inherit}
.dshbm_back:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
.dshbm_headIcon{color:#4d6bfe;display:inline-flex}
.dshbm_title{flex:1;font-size:17px;font-weight:600;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dshbm_count{font-size:12px;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2);border-radius:10px;padding:2px 10px;line-height:18px}
.dshbm_close{color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;border-radius:8px;padding:6px;display:inline-flex}
.dshbm_close:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
.dshbm_body{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:24px 24px 48px;display:flex;justify-content:center;align-items:flex-start}
.dshbm_inner{width:100%;max-width:860px;display:flex;flex-direction:column;gap:14px}
.dshbm_toolbar{display:flex;flex-direction:column;gap:10px}
.dshbm_toolbarRow{display:flex;gap:10px;align-items:center}
.dshbm_search{position:relative;display:flex;align-items:center;flex:1;min-width:0}
.dshbm_searchIcon{position:absolute;left:10px;color:var(--dsw-alias-label-secondary);pointer-events:none}
.dshbm_searchInput{border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);width:100%;color:var(--dsw-alias-label-primary);font:inherit;border-radius:8px;padding:7px 10px 7px 32px;font-size:13px}
.dshbm_searchInput:focus{outline:1px solid #4d6bfe}
.dshbm_tags{display:flex;gap:6px;flex-wrap:wrap}
.dshbm_tag{cursor:pointer;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);border-radius:12px;font-size:12px;line-height:18px;padding:2px 10px}
.dshbm_tag:hover{border-color:var(--dsw-alias-border-l2);color:var(--dsw-alias-label-primary)}
.dshbm_tag[data-on]{background:#4d6bfe;color:#fff;border-color:transparent}
.dshbm_list{display:flex;flex-direction:column;gap:10px}
.dshbm_empty{padding:64px 12px;text-align:center;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.8;display:flex;flex-direction:column;align-items:center;gap:12px}
.dshbm_emptyIcon{color:var(--dsw-alias-label-secondary);opacity:.7}
.dshbm_card{border:1px solid var(--dsw-alias-border-l1);border-radius:12px;padding:14px 16px;display:flex;flex-direction:column;gap:8px;background:var(--dsw-alias-bg-layer-1);box-shadow:0 1px 2px rgba(0,0,0,.06)}
.dshbm_card:hover{border-color:#4d6bfe}
.dshbm_snippet{font-size:13px;line-height:1.7;color:var(--dsw-alias-label-primary);display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;word-break:break-word}
.dshbm_note{font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);background:var(--dsw-alias-bg-layer-2);border-left:3px solid #4d6bfe;border-radius:0 6px 6px 0;padding:6px 10px;word-break:break-word}
.dshbm_meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.dshbm_time{font-size:11px;color:var(--dsw-alias-label-secondary)}
.dshbm_rowTags{display:flex;gap:4px;flex-wrap:wrap}
.dshbm_rowTag{font-size:11px;color:var(--dsw-alias-label-secondary);border:1px solid var(--dsw-alias-border-l1);border-radius:8px;padding:0 6px;line-height:16px;background:var(--dsw-alias-bg-layer-2)}
.dshbm_spacer{flex:1}
.dshbm_iconBtn{color:var(--dsw-alias-label-secondary);cursor:pointer;background:0 0;border:none;border-radius:6px;padding:4px;display:inline-flex}
.dshbm_iconBtn:hover{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary)}
.dshbm_iconBtn:disabled{cursor:default;opacity:.4}
.dshbm_export{cursor:pointer;border:none;border-radius:8px;height:32px;padding:0 14px;font-size:13px;font-weight:500;background:#4d6bfe;color:#fff;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
.dshbm_export:hover{background:#3a56e4}
.dshbm_export:disabled{cursor:default;opacity:.5}
@media(max-width:560px){.dshbm_head{padding-inline:16px}.dshbm_body{padding:16px}.dshbm_toolbarRow{flex-wrap:wrap}.dshbm_search{flex-basis:100%}.dshbm_export{margin-left:auto}.dshbm_card{padding:12px}}
`;
var css = {
  action: "dshbm_action",
  editor: "dshbm_editor",
  editorActions: "dshbm_editorActions",
  editorDialog: "dshbm_editorDialog",
  field: "dshbm_field",
  btn: "dshbm_btn",
  save: "dshbm_save",
  cancel: "dshbm_cancel",
  danger: "dshbm_danger",
  failure: "dshbm_failure",
  footerAction: "dshbm_footerAction",
  footerLabel: "dshbm_footerLabel",
  badge: "dshbm_badge",
  overlay: "dshbm_overlay",
  head: "dshbm_head",
  back: "dshbm_back",
  headIcon: "dshbm_headIcon",
  title: "dshbm_title",
  count: "dshbm_count",
  close: "dshbm_close",
  body: "dshbm_body",
  inner: "dshbm_inner",
  toolbar: "dshbm_toolbar",
  toolbarRow: "dshbm_toolbarRow",
  search: "dshbm_search",
  searchIcon: "dshbm_searchIcon",
  searchInput: "dshbm_searchInput",
  tags: "dshbm_tags",
  tag: "dshbm_tag",
  list: "dshbm_list",
  empty: "dshbm_empty",
  emptyIcon: "dshbm_emptyIcon",
  card: "dshbm_card",
  snippet: "dshbm_snippet",
  note: "dshbm_note",
  meta: "dshbm_meta",
  time: "dshbm_time",
  rowTags: "dshbm_rowTags",
  rowTag: "dshbm_rowTag",
  spacer: "dshbm_spacer",
  iconBtn: "dshbm_iconBtn",
  export: "dshbm_export"
};
var cssTagId = "dsh-bookmarks/client.css";
if (typeof document !== "undefined" && document.querySelector(`style[data-plugin-css=${JSON.stringify(cssTagId)}]`) === null) {
  const tag = document.createElement("style");
  tag.dataset.plugin = "dsh-bookmarks";
  tag.dataset.pluginCss = cssTagId;
  tag.textContent = cssText;
  document.head.appendChild(tag);
}
var zh = {
  "action.bookmark": "\u6536\u85CF\u8FD9\u6761\u56DE\u590D",
  "action.remove": "\u53D6\u6D88\u6536\u85CF",
  "action.edit": "\u7F16\u8F91\u6536\u85CF",
  "action.delete": "\u5220\u9664",
  "action.jump": "\u8DF3\u8F6C\u5230\u6536\u85CF\u7684\u56DE\u590D",
  "note.placeholder": "\u4E3A\u4EC0\u4E48\u6536\u85CF\u8FD9\u6761\u56DE\u590D\uFF1F\uFF08\u53EF\u9009\uFF09",
  "note.aria": "\u6536\u85CF\u5907\u6CE8",
  "note.save": "\u4FDD\u5B58",
  "note.cancel": "\u53D6\u6D88",
  "tags.placeholder": "\u6807\u7B7E\uFF0C\u7528\u9017\u53F7\u5206\u9694\uFF08\u53EF\u9009\uFF09",
  "tags.aria": "\u6536\u85CF\u6807\u7B7E",
  "center.title": "\u6536\u85CF\u4E2D\u5FC3",
  "center.back": "\u8FD4\u56DE",
  "center.empty": "\u8FD8\u6CA1\u6709\u6536\u85CF\u3002\u628A\u9F20\u6807\u79FB\u5230\u67D0\u6761 AI \u56DE\u590D\u4E0A\uFF0C\u70B9\u5F52\u6863\u56FE\u6807\u5373\u53EF\u6536\u85CF\u3002",
  "center.search": "\u641C\u7D22\u6536\u85CF\u2026",
  "center.all": "\u5168\u90E8",
  "center.export": "\u5BFC\u51FA Markdown",
  "center.noResults": "\u6CA1\u6709\u5339\u914D\u7684\u6536\u85CF",
  "center.editNote": "\u7F16\u8F91\u5907\u6CE8",
  "export.exportedAt": "\u5BFC\u51FA\u65F6\u95F4",
  "export.session": "\u4F1A\u8BDD",
  "export.tags": "\u6807\u7B7E",
  "error.conflict": "\u8FD9\u6761\u6536\u85CF\u5DF2\u5728\u522B\u5904\u6539\u52A8\uFF0C\u5DF2\u663E\u793A\u6700\u65B0\u72B6\u6001",
  "error.load": "\u6536\u85CF\u72B6\u6001\u52A0\u8F7D\u5931\u8D25",
  "error.generic": "\u6536\u85CF\u4FDD\u5B58\u5931\u8D25",
  "error.session-gone": "\u4F1A\u8BDD\u5DF2\u4E0D\u5B58\u5728",
  "error.target-gone": "\u76EE\u6807\u6D88\u606F\u4E0D\u5B58\u5728",
  "error.jump": "\u65E0\u6CD5\u6253\u5F00\u6536\u85CF\u7684\u56DE\u590D",
  "error.jump-target": "\u65E0\u6CD5\u5728\u4F1A\u8BDD\u4E2D\u627E\u5230\u6536\u85CF\u7684\u56DE\u590D",
  "error.note-blank": "\u5907\u6CE8\u4E0D\u80FD\u4E3A\u7A7A",
  "error.note-too-large": "\u5907\u6CE8\u592A\u957F",
  "error.tags-invalid": "\u6807\u7B7E\u65E0\u6548"
};
var en = {
  "action.bookmark": "Bookmark this reply",
  "action.remove": "Remove bookmark",
  "action.edit": "Edit bookmark",
  "action.delete": "Delete",
  "action.jump": "Jump to bookmarked reply",
  "note.placeholder": "Why bookmark this reply? (optional)",
  "note.aria": "Bookmark note",
  "note.save": "Save",
  "note.cancel": "Cancel",
  "tags.placeholder": "Tags, comma separated (optional)",
  "tags.aria": "Bookmark tags",
  "center.title": "Bookmarks",
  "center.back": "Back",
  "center.empty": "No bookmarks yet. Hover an assistant reply and click the archive icon to bookmark it.",
  "center.search": "Search bookmarks\u2026",
  "center.all": "All",
  "center.export": "Export Markdown",
  "center.noResults": "No matching bookmarks",
  "center.editNote": "Edit note",
  "export.exportedAt": "Exported at",
  "export.session": "Session",
  "export.tags": "Tags",
  "error.conflict": "This bookmark changed elsewhere; the latest state is shown",
  "error.load": "Could not load bookmarks",
  "error.generic": "Could not save bookmark",
  "error.session-gone": "The session no longer exists",
  "error.target-gone": "The target message no longer exists",
  "error.jump": "Could not open the bookmarked reply",
  "error.jump-target": "Could not find the bookmarked reply in this session",
  "error.note-blank": "The note must not be blank",
  "error.note-too-large": "The note is too long",
  "error.tags-invalid": "Invalid tags"
};
var OK = Object.freeze({ ok: true });
var DISPOSED = Object.freeze({
  ok: false,
  error: Object.freeze({ code: "disposed", message: "bookmark store is disposed" })
});
var INITIAL_VIEW = Object.freeze({ status: "cold", items: /* @__PURE__ */ new Map(), error: null });
var keyOf = (sessionId, messageId) => `${sessionId}\0${messageId}`;
function describe(code) {
  switch (code) {
    case "session-not-found":
      return "error.session-gone";
    case "target-not-found":
      return "error.target-gone";
    case "version-conflict":
      return "error.conflict";
    case "note-blank":
      return "error.note-blank";
    case "note-too-large":
      return "error.note-too-large";
    case "tags-invalid":
      return "error.tags-invalid";
    default:
      return code;
  }
}
function fail(code) {
  return { ok: false, error: { code, message: describe(code) } };
}
function carrierFailure(error) {
  return { ok: false, error: { code: error.code, message: error.message } };
}
function failureText(t, error) {
  const code = error?.code ?? "error.generic";
  const key = describe(code);
  if (key !== code || code === "error.generic") return t(key);
  return error?.message && error.message !== code ? `${code}: ${error.message}` : code;
}
var centerOpen = /* @__PURE__ */ (() => {
  let open = false;
  const listeners = /* @__PURE__ */ new Set();
  const emit = () => {
    for (const listener of listeners)
      try {
        listener();
      } catch {
      }
  };
  return {
    get: () => open,
    set: (value) => {
      if (open !== value) {
        open = value;
        emit();
      }
    },
    toggle: () => {
      open = !open;
      emit();
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
  };
})();
var BookmarkStore = class {
  constructor(remote) {
    __publicField(this, "remote");
    __publicField(this, "view", INITIAL_VIEW);
    __publicField(this, "listeners", /* @__PURE__ */ new Set());
    __publicField(this, "loadPromise", null);
    __publicField(this, "operationTail", Promise.resolve());
    __publicField(this, "disposed", false);
    __publicField(this, "getSnapshot", () => this.view);
    __publicField(this, "subscribe", (listener) => {
      this.listeners.add(listener);
      return () => {
        this.listeners.delete(listener);
      };
    });
    this.remote = remote;
  }
  ensure() {
    if (this.view.status === "ready") return Promise.resolve(OK);
    return this.refresh();
  }
  refresh() {
    if (this.loadPromise !== null) return this.loadPromise;
    this.publish({ status: "loading", items: this.view.items, error: null });
    const pending = this.load();
    this.loadPromise = pending;
    return pending.finally(() => {
      this.loadPromise = null;
    });
  }
  resync() {
    return this.mutate(() => this.refresh(), { seed: false });
  }
  /** Create a bookmark when absent; an existing bookmark is left untouched. */
  bookmark(sessionId, messageId) {
    return this.mutate(async () => {
      const observed = this.view.items.get(keyOf(sessionId, messageId));
      if (observed !== void 0) return OK;
      return await this.putCommitted(sessionId, messageId, void 0, [], null);
    });
  }
  /** Create or replace note/tags for one bookmark. */
  update(sessionId, messageId, note, tags) {
    return this.mutate(async () => {
      const observed = this.view.items.get(keyOf(sessionId, messageId));
      return await this.putCommitted(sessionId, messageId, note, tags, observed?.version ?? null);
    });
  }
  /** Remove one bookmark. */
  remove(sessionId, messageId) {
    return this.mutate(async () => {
      const observed = this.view.items.get(keyOf(sessionId, messageId));
      if (observed === void 0) return OK;
      return await this.deleteCommitted(sessionId, messageId, observed);
    });
  }
  async putCommitted(sessionId, messageId, note, tags, ifVersion) {
    const carried = await this.remote.put({
      sessionId,
      messageId,
      ...note === void 0 ? {} : { note },
      tags,
      ifVersion
    });
    if (!carried.ok) return carrierFailure(carried.error);
    const result = carried.value;
    if (result.ok) {
      this.commit(keyOf(sessionId, messageId), result.value);
      return OK;
    }
    if (result.error.code === "version-conflict") this.commit(keyOf(sessionId, messageId), result.error.current);
    return fail(result.error.code);
  }
  async deleteCommitted(sessionId, messageId, observed) {
    const carried = await this.remote.delete({
      sessionId,
      messageId,
      ifVersion: observed.version
    });
    if (!carried.ok) return carrierFailure(carried.error);
    const result = carried.value;
    if (result.ok) {
      this.commit(keyOf(sessionId, messageId), null);
      return OK;
    }
    if (result.error.code === "version-conflict") this.commit(keyOf(sessionId, messageId), result.error.current);
    return fail(result.error.code);
  }
  dispose() {
    this.disposed = true;
    this.listeners.clear();
  }
  async load() {
    try {
      const carried = await this.remote.list();
      if (this.disposed) return OK;
      if (!carried.ok) {
        this.publish({ status: "error", items: this.view.items, error: carried.error.message });
        return carrierFailure(carried.error);
      }
      const result = carried.value;
      if (!result.ok) {
        this.publish({ status: "error", items: this.view.items, error: describe(result.error.code) });
        return fail(result.error.code);
      }
      const items = /* @__PURE__ */ new Map();
      for (const item of result.value.items) items.set(keyOf(item.sessionId, item.messageId), item);
      this.publish({ status: "ready", items, error: null });
      return OK;
    } catch (error) {
      if (this.disposed) return OK;
      const message = error instanceof Error ? error.message : "bookmark list failed";
      this.publish({ status: "error", items: this.view.items, error: message });
      return { ok: false, error: { code: "transport", message } };
    }
  }
  mutate(operation, options = {}) {
    const guarded = async () => {
      if (this.disposed) return DISPOSED;
      if (options.seed !== false) {
        const loaded = await this.ensure();
        if (!loaded.ok) return loaded;
        if (this.disposed) return DISPOSED;
      }
      try {
        return await operation();
      } catch (error) {
        return {
          ok: false,
          error: {
            code: "transport",
            message: error instanceof Error ? error.message : "bookmark mutation failed"
          }
        };
      }
    };
    const result = this.operationTail.then(guarded, guarded);
    this.operationTail = result.then(
      () => void 0,
      () => void 0
    );
    return result;
  }
  commit(key, item) {
    const items = new Map(this.view.items);
    if (item === null) items.delete(key);
    else items.set(key, item);
    this.publish({ status: "ready", items, error: null });
  }
  publish(view) {
    this.view = Object.freeze(view);
    for (const listener of this.listeners)
      try {
        listener();
      } catch (error) {
        console.error("[dsh-bookmarks] subscriber threw:", error);
      }
  }
};
function BookmarkAction({ messageId, sessionId, ensure, bookmark, update, remove, useBookmarks, t }) {
  const item = useBookmarks((view) => view.items.get(keyOf(sessionId, messageId)));
  const loadFailed = useBookmarks((view) => view.status === "error");
  const [editorOpen, setEditorOpen] = (0, import_react.useState)(false);
  const [draftNote, setDraftNote] = (0, import_react.useState)("");
  const [draftTags, setDraftTags] = (0, import_react.useState)("");
  const [pending, setPending] = (0, import_react.useState)(false);
  const [failure, setFailure] = (0, import_react.useState)(null);
  const seeded = (0, import_react.useRef)(false);
  const alive = (0, import_react.useRef)(true);
  (0, import_react.useEffect)(() => () => {
    alive.current = false;
  }, []);
  const seed = (0, import_react.useCallback)(() => {
    if (seeded.current) return;
    seeded.current = true;
    ensure();
  }, [ensure]);
  const settle = (0, import_react.useCallback)(
    (result) => {
      if (!alive.current) return;
      setPending(false);
      if (result.ok) {
        setFailure(null);
        return;
      }
      setFailure(failureText(t, result.error));
    },
    [t]
  );
  const onToggle = (0, import_react.useCallback)(() => {
    if (item !== void 0) {
      setFailure(null);
      if (!editorOpen) {
        setDraftNote(item.note ?? "");
        setDraftTags((item.tags ?? []).join(", "));
      }
      setEditorOpen(!editorOpen);
      return;
    }
    setPending(true);
    setFailure(null);
    bookmark(sessionId, messageId).then((result) => {
      settle(result);
      if (result.ok && alive.current) {
        setDraftNote("");
        setDraftTags("");
        setEditorOpen(true);
      }
    });
  }, [bookmark, editorOpen, item, messageId, sessionId, settle]);
  const onSave = (0, import_react.useCallback)(() => {
    setPending(true);
    setFailure(null);
    const note = draftNote.trim();
    const tags = draftTags.split(/[,，]/).map((tag) => tag.trim()).filter(Boolean);
    update(sessionId, messageId, note, tags).then((result) => {
      settle(result);
      if (result.ok && alive.current) setEditorOpen(false);
    });
  }, [draftNote, draftTags, messageId, sessionId, settle, update]);
  const onDelete = (0, import_react.useCallback)(() => {
    setPending(true);
    setFailure(null);
    remove(sessionId, messageId).then((result) => {
      settle(result);
      if (result.ok && alive.current) setEditorOpen(false);
    });
  }, [messageId, remove, sessionId, settle]);
  const label = item === void 0 ? t("action.bookmark") : t("action.edit");
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.Tooltip, { label, side: "bottom", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      "button",
      {
        type: "button",
        className: css.action,
        "aria-label": label,
        "aria-pressed": item !== void 0,
        "data-active": item !== void 0 || void 0,
        "data-dshbm-session": sessionId,
        "data-dshbm-message": messageId,
        disabled: pending,
        onFocus: seed,
        onPointerEnter: seed,
        onClick: onToggle,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconArchiveOutlineRegular, { size: 16 })
      }
    ) }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      import_dsh_client_ui_primitives.Modal,
      {
        open: item !== void 0 && editorOpen,
        title: t("action.edit"),
        closeLabel: t("note.cancel"),
        onClose: () => setEditorOpen(false),
        className: css.editorDialog,
        children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: css.editor, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "textarea",
            {
              "data-modal-autofocus": true,
              className: css.field,
              "aria-label": t("note.aria"),
              placeholder: t("note.placeholder"),
              value: draftNote,
              rows: 2,
              onChange: (event) => setDraftNote(event.target.value)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "input",
            {
              className: css.field,
              "aria-label": t("tags.aria"),
              placeholder: t("tags.placeholder"),
              value: draftTags,
              onChange: (event) => setDraftTags(event.target.value)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: css.editorActions, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: `${css.btn} ${css.save}`, disabled: pending, onClick: onSave, children: t("note.save") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: `${css.btn} ${css.danger}`, disabled: pending, onClick: onDelete, children: t("action.delete") }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: `${css.btn} ${css.cancel}`, onClick: () => setEditorOpen(false), children: t("note.cancel") })
          ] }),
          failure !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: css.failure, role: "status", children: failure })
        ] })
      }
    ),
    failure === null && loadFailed && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: css.failure, role: "status", children: t("error.load") }),
    failure !== null && !editorOpen && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: css.failure, role: "status", children: failure })
  ] });
}
function BookmarkCenterToggle({ ensure, useBookmarks, t }) {
  const view = useBookmarks((value) => value);
  const seeded = (0, import_react.useRef)(false);
  const seed = (0, import_react.useCallback)(() => {
    if (seeded.current) return;
    seeded.current = true;
    ensure();
  }, [ensure]);
  const count = view.items.size;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(
    "button",
    {
      type: "button",
      className: css.footerAction,
      "aria-label": t("center.title"),
      title: t("center.title"),
      onClick: () => {
        seed();
        centerOpen.toggle();
      },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconArchiveOutlineRegular, { size: 16 }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: css.footerLabel, children: t("center.title") })
      ]
    }
  );
}
function BookmarkCenterEntry({ ensure, remove, update, jumpTo, useBookmarks, t }) {
  const open = (0, import_react.useSyncExternalStore)(centerOpen.subscribe, centerOpen.get);
  const view = useBookmarks((value) => value);
  const seeded = (0, import_react.useRef)(false);
  (0, import_react.useEffect)(() => {
    if (open && !seeded.current) {
      seeded.current = true;
      ensure();
    }
  }, [open, ensure]);
  if (!open) return null;
  return (0, import_react_dom.createPortal)(
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
      BookmarkCenterOverlay,
      {
        t,
        view,
        remove,
        update,
        jumpTo,
        onClose: () => centerOpen.set(false)
      }
    ),
    document.body
  );
}
function BookmarkCenterOverlay({ t, view, remove, update, jumpTo, onClose }) {
  const [query, setQuery] = (0, import_react.useState)("");
  const [tagFilter, setTagFilter] = (0, import_react.useState)(null);
  const [editingKey, setEditingKey] = (0, import_react.useState)(null);
  const [draftNote, setDraftNote] = (0, import_react.useState)("");
  const [draftTags, setDraftTags] = (0, import_react.useState)("");
  const [pendingKey, setPendingKey] = (0, import_react.useState)(null);
  const [failure, setFailure] = (0, import_react.useState)(null);
  const [jumping, setJumping] = (0, import_react.useState)(false);
  const jumpController = (0, import_react.useRef)(null);
  (0, import_react.useEffect)(() => () => jumpController.current?.abort(), []);
  const items = (0, import_react.useMemo)(() => [...view.items.values()], [view]);
  const allTags = (0, import_react.useMemo)(() => {
    const set = /* @__PURE__ */ new Set();
    for (const item of items) for (const tag of item.tags) set.add(tag);
    return [...set].sort();
  }, [items]);
  const filtered = (0, import_react.useMemo)(() => {
    const q = query.trim().toLowerCase();
    return items.filter((item) => {
      if (tagFilter !== null && !item.tags.includes(tagFilter)) return false;
      if (q === "") return true;
      return `${item.snippet} ${item.note ?? ""} ${item.tags.join(" ")} ${item.sessionId}`.toLowerCase().includes(q);
    });
  }, [items, query, tagFilter]);
  (0, import_react.useEffect)(() => {
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  const settle = (key, result) => {
    setPendingKey(null);
    if (result.ok) {
      setFailure(null);
      setEditingKey(null);
      return;
    }
    setFailure(failureText(t, result.error));
    if (editingKey !== key) setEditingKey(null);
  };
  const startEdit = (item) => {
    setFailure(null);
    setEditingKey(keyOf(item.sessionId, item.messageId));
    setDraftNote(item.note ?? "");
    setDraftTags((item.tags ?? []).join(", "));
  };
  const saveEdit = (item) => {
    setPendingKey(keyOf(item.sessionId, item.messageId));
    const note = draftNote.trim();
    const tags = draftTags.split(/[,，]/).map((tag) => tag.trim()).filter(Boolean);
    update(item.sessionId, item.messageId, note, tags).then((result) => settle(keyOf(item.sessionId, item.messageId), result));
  };
  const deleteItem = (item) => {
    setPendingKey(keyOf(item.sessionId, item.messageId));
    remove(item.sessionId, item.messageId).then((result) => settle(keyOf(item.sessionId, item.messageId), result));
  };
  const openBookmark = async (item) => {
    if (jumpController.current !== null) return;
    const controller = new AbortController();
    jumpController.current = controller;
    setFailure(null);
    setJumping(true);
    try {
      const found = await jumpTo(item, controller.signal);
      if (controller.signal.aborted) return;
      if (found) onClose();
      else setFailure(t("error.jump-target"));
    } catch (error) {
      if (!controller.signal.aborted) {
        console.error("[dsh-bookmarks] jump failed:", error);
        setFailure(t("error.jump"));
      }
    } finally {
      jumpController.current = null;
      if (!controller.signal.aborted) setJumping(false);
    }
  };
  const exportMarkdown = () => {
    const lines = ["# DSH \u4E66\u7B7E", "", `> ${t("export.exportedAt")}: ${(/* @__PURE__ */ new Date()).toLocaleString()}`, ""];
    for (const item of items) {
      lines.push("---", "");
      if (item.tags.length > 0) lines.push(`**${t("export.tags")}:** ${item.tags.map((tag) => `\`${tag}\``).join(" ")}`, "");
      if (item.note) lines.push(`> ${item.note}`, "");
      if (item.snippet) lines.push(item.snippet, "");
      lines.push(`<small>${t("export.session")}: \`${item.sessionId}\` \xB7 ${new Date(item.createdAt).toLocaleString()}</small>`, "");
    }
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "dsh-bookmarks.md";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: css.overlay, role: "dialog", "aria-label": t("center.title"), children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: css.head, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: css.back, onClick: onClose, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconChevronLeftOutlineRegular, {}),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("center.back") })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: css.headIcon, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconArchiveOutlineRegular, { size: 18 }) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: css.title, children: t("center.title") }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: css.count, children: String(items.length) }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: css.close, "aria-label": t("note.cancel"), onClick: onClose, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconCloseOutlineRegular, {}) })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: css.body, children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: css.inner, children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: css.toolbar, children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: css.toolbarRow, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { className: css.search, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: css.searchIcon, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconSearchOutlineRegular, {}) }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
              "input",
              {
                className: css.searchInput,
                type: "text",
                value: query,
                placeholder: t("center.search"),
                onChange: (event) => setQuery(event.target.value)
              }
            )
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", { type: "button", className: css.export, disabled: items.length === 0, onClick: exportMarkdown, children: [
            /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconDownloadOutlineRegular, {}),
            t("center.export")
          ] })
        ] }),
        allTags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: css.tags, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: css.tag, "data-on": tagFilter === null || void 0, onClick: () => setTagFilter(null), children: t("center.all") }),
          allTags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
            "button",
            {
              type: "button",
              className: css.tag,
              "data-on": tagFilter === tag || void 0,
              onClick: () => setTagFilter(tagFilter === tag ? null : tag),
              children: tag
            },
            tag
          ))
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: css.list, children: [
        view.status === "loading" && items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: css.empty, children: "\u2026" }),
        view.status !== "loading" && items.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: css.empty, children: [
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: css.emptyIcon, children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconArchiveOutlineRegular, { size: 32 }) }),
          /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: t("center.empty") })
        ] }),
        items.length > 0 && filtered.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: css.empty, children: t("center.noResults") }),
        filtered.map((item) => {
          const key = keyOf(item.sessionId, item.messageId);
          const isEditing = editingKey === key;
          const isPending = pendingKey === key;
          return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: css.card, children: [
            isEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "textarea",
                {
                  className: css.field,
                  "aria-label": t("note.aria"),
                  value: draftNote,
                  rows: 2,
                  onChange: (event) => setDraftNote(event.target.value)
                }
              ),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
                "input",
                {
                  className: css.field,
                  "aria-label": t("tags.aria"),
                  value: draftTags,
                  placeholder: t("tags.placeholder"),
                  onChange: (event) => setDraftTags(event.target.value)
                }
              )
            ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
              item.snippet && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: css.snippet, children: item.snippet }),
              item.note && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: css.note, children: item.note })
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: css.meta, children: [
              item.tags.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: css.rowTags, children: item.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: css.rowTag, children: tag }, tag)) }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: css.time, children: new Date(item.createdAt).toLocaleString() }),
              /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: css.spacer }),
              isEditing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: css.iconBtn, disabled: isPending, onClick: () => saveEdit(item), "aria-label": t("note.save"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconCheckOutlineRegular, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: css.iconBtn, onClick: () => setEditingKey(null), "aria-label": t("note.cancel"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconCloseOutlineRegular, {}) })
              ] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: css.iconBtn, disabled: jumping, onClick: () => openBookmark(item), "aria-label": t("action.jump"), title: t("action.jump"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconRightUpOutlineRegular, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: css.iconBtn, onClick: () => startEdit(item), "aria-label": t("center.editNote"), title: t("center.editNote"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconEditOutlineRegular, {}) }),
                /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", { type: "button", className: css.iconBtn, disabled: isPending, onClick: () => deleteItem(item), "aria-label": t("action.delete"), title: t("action.delete"), children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_dsh_client_ui_primitives.IconTrashOutlineRegular, {}) })
              ] })
            ] })
          ] }, key);
        })
      ] }),
      failure !== null && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: css.failure, role: "status", children: failure })
    ] }) })
  ] });
}
var NS = "bookmarks";
var inject = ["slots", "remote", "locale", "sessions"];
async function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, { zh, en }), "bookmarks: dictionaries");
  await ctx.remote.$mount(TYPERT_REMOTE);
  const remote = ctx.get("remote.bookmarks");
  const store = new BookmarkStore(remote);
  ctx.on("connection/reset", () => {
    if (store.getSnapshot().status !== "cold") store.resync();
  });
  ctx.effect(
    () => () => {
      store.dispose();
    },
    "bookmarks: store dispose"
  );
  ctx.effect(() => {
    const onKey = (event) => {
      if (event.altKey && !event.ctrlKey && !event.metaKey && event.code === "KeyB") {
        event.preventDefault();
        centerOpen.toggle();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, "bookmarks: alt-b toggle");
  ctx.slots.inject("conversation.chat.assistant-actions", () => {
    const dispose = ctx.slots.register(
      {
        name: "conversation.chat.assistant-actions",
        id: "bookmark",
        order: 20,
        locale: NS,
        inject: () => ({
          hooks: { bookmarks: store },
          ensure: () => store.ensure(),
          bookmark: (sessionId, messageId) => store.bookmark(sessionId, messageId),
          update: (sessionId, messageId, note, tags) => store.update(sessionId, messageId, note, tags),
          remove: (sessionId, messageId) => store.remove(sessionId, messageId)
        })
      },
      BookmarkAction
    );
    return () => {
      dispose();
    };
  });
  ctx.slots.inject("conversation.session.header.actions", () => ctx.slots.register(
    { name: "conversation.session.header.actions", id: "bookmarks-session-anchor" },
    ({ sessionId }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { hidden: true, "data-dshbm-header": "", "data-dshbm-session": sessionId })
  ));
  ctx.slots.inject("sidebar.footer.action", () => {
    const dispose = ctx.slots.register(
      {
        name: "sidebar.footer.action",
        id: "bookmarks",
        order: 20,
        locale: NS,
        inject: () => ({
          hooks: { bookmarks: store },
          ensure: () => store.ensure()
        })
      },
      BookmarkCenterToggle
    );
    return () => {
      dispose();
    };
  });
  ctx.slots.inject("shell.overlay", () => {
    const dispose = ctx.slots.register(
      {
        name: "shell.overlay",
        id: "bookmarks",
        order: 10,
        locale: NS,
        inject: () => ({
          hooks: { bookmarks: store },
          ensure: () => store.ensure(),
          update: (sessionId, messageId, note, tags) => store.update(sessionId, messageId, note, tags),
          remove: (sessionId, messageId) => store.remove(sessionId, messageId),
          jumpTo: (item, signal) => jumpToBookmark(ctx, item, signal)
        })
      },
      BookmarkCenterEntry
    );
    return () => {
      dispose();
    };
  });
}

		return module.exports;
	}
});
