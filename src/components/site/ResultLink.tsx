import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import type { SearchResult } from "@/lib/search";

export function ResultLink({
  result,
  className,
  children,
  onClick,
}: {
  result: SearchResult;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}) {
  const props = { className, onClick, params: { slug: result.slug } };
  if (result.kind === "artigo")
    return (
      <Link to="/artigos/$slug" {...props}>
        {children}
      </Link>
    );
  if (result.kind === "receita")
    return (
      <Link to="/receitas/$slug" {...props}>
        {children}
      </Link>
    );
  return (
    <Link to="/dicionario/$slug" {...props}>
      {children}
    </Link>
  );
}
