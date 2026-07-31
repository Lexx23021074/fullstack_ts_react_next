import type { Article } from "../types/article";

interface ArticleListProps {
  items: Article[]; // або itms, залежно від того, яку назву пропа ти обрав в App.tsx
}

export default function ArticleList({ items }: ArticleListProps) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item.objectID}>
          <a
            href={item.url}
            target="_blank"
            rel="noreferrer"
          >
            {item.title}
          </a>
        </li>
      ))}
    </ul>
  );
}
