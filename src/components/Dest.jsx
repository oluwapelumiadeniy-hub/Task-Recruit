import { Link, useSearchParams } from "react-router-dom";
import { PACKAGE_NAMES } from "../config";
import { destinationUrl } from "../lib/destinations";

export default function Dest({ kind, children, ...rest }) {
  const [params] = useSearchParams();
  const key = (params.get("package") || "").trim().toLowerCase();
  const selectedPackage = PACKAGE_NAMES[key] || "";

  if (kind === "privacy") return <Link to="/privacy" {...rest}>{children}</Link>;
  if (kind === "terms") return <Link to="/terms" {...rest}>{children}</Link>;

  const href = destinationUrl(kind, selectedPackage);
  const external = kind !== "email";
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}
