import {
  EditorContent,
  NodeViewContent,
  NodeViewWrapper,
  ReactNodeViewRenderer,
  useEditor,
  useEditorState,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { TableKit } from "@tiptap/extension-table";
import TaskItem from "@tiptap/extension-task-item";
import TaskList from "@tiptap/extension-task-list";
import bash from "highlight.js/lib/languages/bash";
import css from "highlight.js/lib/languages/css";
import java from "highlight.js/lib/languages/java";
import javascript from "highlight.js/lib/languages/javascript";
import json from "highlight.js/lib/languages/json";
import python from "highlight.js/lib/languages/python";
import typescript from "highlight.js/lib/languages/typescript";
import xml from "highlight.js/lib/languages/xml";
import { createLowlight } from "lowlight";
import { useEffect, useState } from "react";

import {
  SaveCheck,
  SquarePen,
  Bold,
  Check,
  Code,
  CodeXml,
  Copy,
  Heading1,
  Heading2,
  Italic,
  Link as LinkIcon,
  List,
  ListChecks,
  ListOrdered,
  Redo2,
  Quote,
  Strikethrough,
  Table,
  Undo2,
  Underline,
} from "lucide-react";

const lowlight = createLowlight({
  bash,
  css,
  java,
  javascript,
  json,
  python,
  typescript,
  xml,
});

function CodeBlockView({ node }) {
  const [copyStatus, setCopyStatus] = useState("idle");
  const language = node.attrs.language;

  useEffect(() => {
    if (copyStatus === "idle") return undefined;

    const timeoutId = window.setTimeout(() => setCopyStatus("idle"), 1600);
    return () => window.clearTimeout(timeoutId);
  }, [copyStatus]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(node.textContent);
      setCopyStatus("copied");
    } catch (error) {
      console.error("Unable to copy this code block to the clipboard.", error);
      setCopyStatus("error");
    }
  };

  return (
    <NodeViewWrapper className="my-3 overflow-hidden rounded">
      <div
        contentEditable={false}
        className="code-block-header flex items-center justify-between gap-3 px-3 py-2 text-sm"
      >
        <span className="font-medium">{language || "Plain text"}</span>
        <button
          type="button"
          aria-label={
            copyStatus === "copied"
              ? "Code copied"
              : copyStatus === "error"
                ? "Copy failed"
                : "Copy code"
          }
          title={copyStatus === "error" ? "Copy failed" : "Copy code"}
          onMouseDown={(event) => event.preventDefault()}
          onClick={copyCode}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-gfg-green"
        >
          {copyStatus === "copied" ? (
            <Check size={14} aria-hidden="true" />
          ) : (
            <Copy size={14} aria-hidden="true" />
          )}
          {copyStatus === "copied"
            ? "Copied!"
            : copyStatus === "error"
              ? "Copy failed"
              : "Copy code"}
        </button>
        <span className="sr-only" aria-live="polite">
          {copyStatus === "copied"
            ? "Code copied to clipboard"
            : copyStatus === "error"
              ? "Unable to copy code. Select the snippet and copy it manually."
              : ""}
        </span>
      </div>
      <pre className="code-block-content overflow-x-auto p-3">
        <NodeViewContent
          as="code"
          className={language ? `language-${language}` : undefined}
        />
      </pre>
    </NodeViewWrapper>
  );
}

const CodeBlockWithCopy = CodeBlockLowlight.extend({
  addNodeView() {
    return ReactNodeViewRenderer(CodeBlockView);
  },
});

function ReactRouter() {
  const [edit, setEdit] = useState(false);
  const [codeTheme, setCodeTheme] = useState("github");
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        link: {
          openOnClick: false,
        },
        codeBlock: false,
      }),
      CodeBlockWithCopy.configure({ lowlight }),
      TableKit,
      TaskList,
      TaskItem,
    ],
    content:
      "<p>A Library for handling navigation in react app applications.</p>",
    editable: false,
    shouldRerenderOnTransaction: true,
    editorProps: {
      attributes: {
        "aria-label": "Rich text editor",
        class:
          "min-h-[60vh] px-4 py-3 text-gfg-text outline-none [&_a]:text-blue-700 [&_a]:underline [&_blockquote]:border-l-4 [&_blockquote]:border-gfg-green [&_blockquote]:pl-3 [&_code]:rounded [&_code]:bg-gray-100 [&_code]:px-1 [&_code]:font-mono [&_h1]:mb-3 [&_h1]:text-3xl [&_h1]:font-bold [&_h2]:mb-2 [&_h2]:text-2xl [&_h2]:font-bold [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-semibold [&_li]:ml-5 [&_ol]:list-decimal [&_p]:mb-3 [&_pre]:my-3 [&_pre]:overflow-x-auto [&_pre]:rounded [&_pre]:bg-gray-100 [&_pre]:p-3 [&_ul]:list-disc",
      },
    },
  });
  const editorState = useEditorState({
    editor,
    selector: ({ editor: currentEditor }) => ({
      isCodeBlockActive: currentEditor?.isActive("codeBlock") ?? false,
      codeLanguage: currentEditor?.getAttributes("codeBlock").language ?? "",
      isTableActive: currentEditor?.isActive("table") ?? false,
      canUndo: currentEditor?.can().undo() ?? false,
      canRedo: currentEditor?.can().redo() ?? false,
    }),
  });

  useEffect(() => {
    editor?.setEditable(edit);
  }, [edit, editor]);

  const addLink = () => {
    if (!editor) return;

    const href = window.prompt("Enter the link URL");
    if (!href) return;

    if (editor.state.selection.empty) {
      editor
        .chain()
        .focus()
        .insertContent({
          type: "text",
          text: "link text",
          marks: [{ type: "link", attrs: { href } }],
        })
        .run();
      return;
    }

    editor.chain().focus().setLink({ href }).run();
  };

  const formattingButtons = [
    {
      label: "Heading 1",
      icon: Heading1,
      active: editor?.isActive("heading", { level: 1 }) ?? false,
      onClick: () => editor?.chain().focus().toggleHeading({ level: 1 }).run(),
    },
    {
      label: "Heading 2",
      icon: Heading2,
      active: editor?.isActive("heading", { level: 2 }) ?? false,
      onClick: () => editor?.chain().focus().toggleHeading({ level: 2 }).run(),
    },
    {
      label: "Bold",
      icon: Bold,
      active: editor?.isActive("bold") ?? false,
      onClick: () => editor?.chain().focus().toggleBold().run(),
    },
    {
      label: "Italic",
      icon: Italic,
      active: editor?.isActive("italic") ?? false,
      onClick: () => editor?.chain().focus().toggleItalic().run(),
    },
    {
      label: "Underline",
      icon: Underline,
      active: editor?.isActive("underline") ?? false,
      onClick: () => editor?.chain().focus().toggleUnderline().run(),
    },
    {
      label: "Strikethrough",
      icon: Strikethrough,
      active: editor?.isActive("strike") ?? false,
      onClick: () => editor?.chain().focus().toggleStrike().run(),
    },
    {
      label: "Link",
      icon: LinkIcon,
      active: editor?.isActive("link") ?? false,
      onClick: addLink,
    },
    {
      label: "Bulleted list",
      icon: List,
      active: editor?.isActive("bulletList") ?? false,
      onClick: () => editor?.chain().focus().toggleBulletList().run(),
    },
    {
      label: "Numbered list",
      icon: ListOrdered,
      active: editor?.isActive("orderedList") ?? false,
      onClick: () => editor?.chain().focus().toggleOrderedList().run(),
    },
    {
      label: "Checklist",
      icon: ListChecks,
      active: editor?.isActive("taskList") ?? false,
      onClick: () => editor?.chain().focus().toggleTaskList().run(),
    },
    {
      label: "Insert table",
      icon: Table,
      active: editor?.isActive("table") ?? false,
      onClick: () =>
        editor
          ?.chain()
          .focus()
          .insertTable({ rows: 3, cols: 3, withHeaderRow: true })
          .run(),
    },
    {
      label: "Quote",
      icon: Quote,
      active: editor?.isActive("blockquote") ?? false,
      onClick: () => editor?.chain().focus().toggleBlockquote().run(),
    },
    {
      label: "Inline code",
      icon: Code,
      active: editor?.isActive("code") ?? false,
      onClick: () => editor?.chain().focus().toggleCode().run(),
    },
    {
      label: "Code block",
      icon: CodeXml,
      active: editor?.isActive("codeBlock") ?? false,
      onClick: () => editor?.chain().focus().toggleCodeBlock().run(),
    },
  ];

  return (
    <article className="space-y-4 p-4">
      <header className="space-y-2">
        <div className="flex justify-between">
          {" "}
          <h1 className="text-5xl font-bold underline">React Router</h1>
          <button
            type="button"
            aria-label={edit ? "Finish editing" : "Edit text"}
            aria-pressed={edit}
            title={edit ? "Finish editing" : "Edit text"}
            onClick={() => setEdit((current) => !current)}
          >
            {edit ? <SaveCheck /> : <SquarePen />}
          </button>
        </div>

        {edit && (
          <p className="text-sm text-gfg-muted">
            Select text or place the cursor, then use the toolbar to format it.
          </p>
        )}
      </header>

      <section className="space-y-2">
        {edit && (
          <div
            role="toolbar"
            aria-label="Text formatting"
            className="flex flex-wrap gap-1 rounded border border-gfg-border bg-white p-2"
          >
            {formattingButtons.map(
              ({ label, icon: Icon, active, onClick }) => (
                <button
                  key={label}
                  type="button"
                  aria-label={label}
                  aria-pressed={active}
                  title={label}
                  disabled={!editor}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={onClick}
                  className={`rounded p-2 focus-visible:outline-2 focus-visible:outline-gfg-green ${
                    active
                      ? "bg-gfg-green text-white"
                      : "text-gfg-text hover:bg-gfg-green-light"
                  }`}
                >
                  <Icon size={16} aria-hidden="true" />
                </button>
              ),
            )}
            <label className="flex items-center gap-2 px-2 text-sm text-gfg-text">
              Code language
              <select
                aria-label="Code language"
                value={editorState?.codeLanguage ?? ""}
                disabled={!editorState?.isCodeBlockActive}
                onChange={(event) =>
                  editor
                    ?.chain()
                    .focus()
                    .updateAttributes("codeBlock", {
                      language: event.target.value || null,
                    })
                    .run()
                }
                className="rounded border border-gfg-border bg-white px-2 py-1 disabled:opacity-50"
              >
                <option value="">Plain text</option>
                <option value="bash">Bash</option>
                <option value="css">CSS</option>
                <option value="xml">HTML</option>
                <option value="java">Java</option>
                <option value="javascript">JavaScript</option>
                <option value="json">JSON</option>
                <option value="python">Python</option>
                <option value="typescript">TypeScript</option>
              </select>
            </label>
            <label className="flex items-center gap-2 px-2 text-sm text-gfg-text">
              Code theme
              <select
                aria-label="Code theme"
                value={codeTheme}
                onChange={(event) => setCodeTheme(event.target.value)}
                className="rounded border border-gfg-border bg-white px-2 py-1"
              >
                <option value="github">GitHub Light</option>
                <option value="dracula">Dracula</option>
                <option value="monokai">Monokai</option>
              </select>
            </label>
            <div className="flex gap-1 border-l border-gfg-border pl-1">
              <button
                type="button"
                aria-label="Undo"
                title="Undo"
                disabled={!editorState?.canUndo}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => editor?.chain().focus().undo().run()}
                className="rounded p-2 text-gfg-text hover:bg-gfg-green-light disabled:opacity-50"
              >
                <Undo2 size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Redo"
                title="Redo"
                disabled={!editorState?.canRedo}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => editor?.chain().focus().redo().run()}
                className="rounded p-2 text-gfg-text hover:bg-gfg-green-light disabled:opacity-50"
              >
                <Redo2 size={16} aria-hidden="true" />
              </button>
            </div>
            {editorState?.isTableActive && (
              <div className="flex flex-wrap items-center gap-1 border-l border-gfg-border pl-2">
                <button
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => editor.chain().focus().addRowAfter().run()}
                  className="rounded px-2 py-1 text-sm text-gfg-text hover:bg-gfg-green-light"
                >
                  Add row
                </button>
                <button
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => editor.chain().focus().addColumnAfter().run()}
                  className="rounded px-2 py-1 text-sm text-gfg-text hover:bg-gfg-green-light"
                >
                  Add column
                </button>
                <button
                  type="button"
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => editor.chain().focus().deleteTable().run()}
                  className="rounded px-2 py-1 text-sm text-red-700 hover:bg-red-50"
                >
                  Delete table
                </button>
              </div>
            )}
          </div>
        )}
        <div
          className={`min-h-[60vh] rounded border border-gfg-border bg-white code-theme-${codeTheme}`}
        >
          <EditorContent editor={editor} />
        </div>
      </section>
    </article>
  );
}

export default ReactRouter;
