import { Link } from "react-router-dom";
// Reusable button. Props decide the look (variant) and whether it is a link or a <button>.
export default function Button({ to, variant = "primary", children, ...rest }) {
  const cls = `btn btn-${variant}`;
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return <button className={cls} {...rest}>{children}</button>;
}
