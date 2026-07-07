export default function MagneticButton({ href, children, variant = "primary", className = "" }) {
  const classes = ["magnetic-btn", variant, className].filter(Boolean).join(" ");

  return (
    <a className={classes} href={href} data-magnetic>
      {children}
    </a>
  );
}
