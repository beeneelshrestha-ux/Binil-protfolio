export default function SplitChars({ children, className = "" }) {
  return <span className={`split-chars ${className}`.trim()}>{children}</span>;
}

export function SplitLines({ children, className = "", as: Tag = "p" }) {
  return <Tag className={`split-lines ${className}`.trim()}>{children}</Tag>;
}
