const TOKEN_RE =
  /(\/\/[^\n]*)|('(?:\\[\s\S]|[^'\\])*'|"(?:\\[\s\S]|[^"\\])*"|`(?:\\[\s\S]|[^`\\])*`)|\b(interface|type|const|let|function|return|switch|case|break|default|new|import|export|from|as|extends|implements|string|number|boolean|void)\b|\b(\d+)\b|\b([A-Z][A-Za-z0-9_]*)\b|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)(?=\s*:)|([{}()[\];:,.<>=|&?!+\-*])/g;

function tokenize(code) {
  const tokens = [];
  let lastIndex = 0;
  let match;

  TOKEN_RE.lastIndex = 0;

  while ((match = TOKEN_RE.exec(code)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ value: code.slice(lastIndex, match.index) });
    }

    let className = "";
    if (match[1]) className = "tok-comment";
    else if (match[2]) className = "tok-string";
    else if (match[3]) className = "tok-keyword";
    else if (match[4]) className = "tok-number";
    else if (match[5]) className = "tok-type";
    else if (match[6]) className = "tok-fn";
    else if (match[7]) className = "tok-prop";
    else if (match[8]) className = "tok-punc";

    tokens.push({ value: match[0], className });
    lastIndex = TOKEN_RE.lastIndex;
  }

  if (lastIndex < code.length) {
    tokens.push({ value: code.slice(lastIndex) });
  }

  return tokens;
}

export default function SyntaxCode({ code }) {
  const tokens = tokenize(code);

  return (
    <pre className="overflow-x-auto font-mono text-[13px] leading-relaxed text-[#e6edf3]">
      <code>
        {tokens.map((token, index) =>
          token.className ? (
            <span key={index} className={token.className}>
              {token.value}
            </span>
          ) : (
            token.value
          ),
        )}
      </code>
    </pre>
  );
}
