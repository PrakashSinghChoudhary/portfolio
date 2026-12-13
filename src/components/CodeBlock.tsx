export interface CodeBlockProps {
  filename: string;
  code: string;
  highlight?: number[];
  langLabel?: string;
  className?: string;
}

function annotateBlockComments(lines: string[]) {
  let inBlockComment = false;
  return lines.map((line) => {
    const trimmed = line.trim();
    const startsBlock = trimmed.startsWith("/*");
    const endsBlock = trimmed.endsWith("*/");
    const insideBlock = inBlockComment;

    if (startsBlock && !endsBlock) {
      inBlockComment = true;
    } else if (inBlockComment && (endsBlock || trimmed.includes("*/"))) {
      inBlockComment = false;
    }

    return { line, forceBlockComment: insideBlock || (startsBlock && !endsBlock) };
  });
}

export default function CodeBlock({
  filename,
  code,
  highlight,
  langLabel,
  className = "my-8",
}: CodeBlockProps) {
  const lines = code.trimEnd().split("\n");
  const lineEntries = annotateBlockComments(lines);

  return (
    <div
      className={`relative overflow-hidden rounded-xl border bg-(--code-bg) border-(--code-border) ${className}`}
    >
      <div className="flex items-center justify-between border-b px-4 py-2.5 border-(--code-border)">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.25 w-2.25 rounded-full bg-[#2a2a2a]" />
            <span className="h-2.25 w-2.25 rounded-full bg-[#2a2a2a]" />
            <span className="h-2.25 w-2.25 rounded-full bg-[#2a2a2a]" />
          </div>
          <span className="ml-2 text-[11px] font-mono tracking-[0.04em] text-[#8a8a8a]">
            {filename}
          </span>
          {langLabel && (
            <span className="rounded bg-[#1d1d1d] px-1.5 py-0.5 text-[10px] font-mono tracking-[0.06em] text-[#6a6a6a]">
              {langLabel}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <span className="hidden md:inline text-[10px] font-mono text-[#4a4a4a]">
            UTF-8 • {lines.length} LOC
          </span>
        </div>
      </div>

      <div className="grid grid-cols-[44px_1fr] text-[13px] leading-[1.85]">
        <div className="select-none border-r py-4 text-right pr-3 font-mono text-[11px] text-[#3a3a3a] leading-[1.85] border-(--code-border)">
          {lines.map((_, i) => (
            <div
              key={i}
              className={
                highlight?.includes(i + 1)
                  ? "text-[#c2d94c] bg-[#c2d94c]/10 -mr-3 pr-3"
                  : ""
              }
            >
              {i + 1}
            </div>
          ))}
        </div>
        <pre className="overflow-x-auto py-4 pl-4 pr-6 font-mono text-[#c8c8c8]">
          <code>
            {lineEntries.map(({ line, forceBlockComment }, idx) => {
              const n = idx + 1;
              const isH = highlight?.includes(n);
              return (
                <div
                  key={n}
                  className={
                    isH
                      ? "bg-[#c2d94c]/[0.07] -ml-4 pl-4 border-l-2 border-[#c2d94c]/60"
                      : ""
                  }
                >
                  {renderLine(line, langLabel, forceBlockComment)}
                </div>
              );
            })}
          </code>
        </pre>
      </div>
    </div>
  );
}

const JAVA_TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*.*?\*\/)|('(?:\\.|[^'])*'|"(?:\\.|[^"])*")|(@\w+)|(\b(?:abstract|assert|break|case|catch|class|const|continue|default|do|else|enum|extends|final|finally|for|goto|if|implements|import|instanceof|interface|native|new|package|permits|private|protected|public|record|return|sealed|static|strictfp|super|switch|synchronized|this|throw|throws|transient|try|var|volatile|while|yield)\b)|(\b(?:boolean|byte|char|double|float|int|long|short|void)\b)|(\b(?:true|false|null)\b|\b(?:0[xXbB][0-9a-fA-F_]+[lL]?|\d[\d_]*(?:\.[\d_]+)?(?:[eE][+-]?[\d_]+)?[fFdDlL]?)\b)|(\b[A-Z][a-zA-Z0-9_]*\b)|(\b[a-zA-Z_$][a-zA-Z0-9_$]*(?=\s*\())|(\b[a-zA-Z_$][a-zA-Z0-9_$]*\b)|([{}()\[\];,.:?])|([=<>!&|+*\/%~^-]+)|(\s+)|([^\s]+)/g;

const TOKEN_REGEX =
  /(\/\/[^\n]*|\/\*.*?\*\/|#[^\n]*|--\s[^\n]*|<!--.*?-->)|('(?:\\.|[^'])*'|"(?:\\.|[^"])*"|`(?:\\.|[^`])*`)|(@\w+)|(\b(?:import|export|from|as|package|func|struct|defer|chan|select|go|range|make|nil|len|cap|append|copy|delete|panic|recover|class|interface|type|extends|implements|new|this|super|private|public|protected|static|readonly|constructor|override|abstract|final|enum|record|sealed|permits|volatile|synchronized|transient|throws|for|while|do|const|let|var|function|return|if|else|switch|case|default|break|continue|try|catch|finally|throw|async|await|typeof|instanceof|keyof|in|http|upstream|server|listen|server_name|location|proxy_pass|proxy_set_header|proxy_http_version|ssl_certificate|ssl_certificate_key|keepalive|weight|max_fails|fail_timeout|backup|sqlc|npm|npx|docker)\b)|(\b(?:string|number|boolean|void|any|unknown|never|null|undefined|int|short|long|float|double|char|int8|int16|int32|int64|uint|uint8|uint16|uint32|uint64|uintptr|float32|float64|bool|byte|rune|error|Promise|Record|Array|Map|Set|Date|Object|Function|generate|init|build|run|test)\b)|(\b(?:true|false)\b|\b(?:0[xXbB][0-9a-fA-F_]+[lL]?|\d[\d_]*(?:\.[\d_]+)?(?:[eE][+-]?[\d_]+)?[fFdDlL]?)\b)|(\b[A-Z][a-zA-Z0-9_]*\b)|(\b[a-zA-Z_$][a-zA-Z0-9_$]*(?=\s*\())|(\b[a-zA-Z_$][a-zA-Z0-9_$]*\b)|([{}()\[\];,.:?])|([=<>!&|+*\/%-]+)|(\s+)|([^\s]+)/g;

function renderLine(
  line: string,
  langLabel?: string,
  forceBlockComment = false,
) {
  if (line.length === 0) {
    return <span>{"\u00A0"}</span>;
  }

  if (forceBlockComment) {
    return <span className="text-[#6e7681] italic">{line}</span>;
  }

  const isJava = langLabel?.trim().toLowerCase() === "java";
  const trimmed = line.trim();
  if (
    trimmed.startsWith("//") ||
    (!isJava && (trimmed.startsWith("#") || trimmed.startsWith("--"))) ||
    (trimmed.startsWith("<!--") && trimmed.endsWith("-->"))
  ) {
    return <span className="text-[#6e7681] italic">{line}</span>;
  }

  const regex = isJava ? JAVA_TOKEN_REGEX : TOKEN_REGEX;
  regex.lastIndex = 0;
  let match: RegExpExecArray | null;
  const elements: React.ReactNode[] = [];
  let key = 0;

  while ((match = regex.exec(line)) !== null) {
    const [
      full,
      comment,
      str,
      decorator,
      keyword,
      builtinType,
      literal,
      customType,
      fnCall,
      ,
      punct,
      op,
      space,
    ] = match;

    if (space) {
      elements.push(<span key={key++}>{full}</span>);
    } else if (comment) {
      elements.push(
        <span key={key++} className="text-[#6e7681] italic">
          {full}
        </span>,
      );
    } else if (str) {
      elements.push(
        <span key={key++} className="text-[#c2d94c]">
          {full}
        </span>,
      );
    } else if (decorator) {
      elements.push(
        <span key={key++} className="text-[#d2a8ff]">
          {full}
        </span>,
      );
    } else if (keyword) {
      elements.push(
        <span key={key++} className="text-[#ff7b72]">
          {full}
        </span>,
      );
    } else if (builtinType || customType) {
      elements.push(
        <span key={key++} className="text-[#79c0ff]">
          {full}
        </span>,
      );
    } else if (literal) {
      elements.push(
        <span key={key++} className="text-[#ffab70]">
          {full}
        </span>,
      );
    } else if (fnCall) {
      elements.push(
        <span key={key++} className="text-[#d2a8ff]">
          {full}
        </span>,
      );
    } else if (punct || op) {
      elements.push(
        <span key={key++} className="text-[#7d8590]">
          {full}
        </span>,
      );
    } else {
      elements.push(
        <span key={key++} className="text-[#e6edf3]">
          {full}
        </span>,
      );
    }
  }

  return <span>{elements}</span>;
}
