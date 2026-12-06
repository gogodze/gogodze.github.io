import "./tag-list.css";

export default function TagList({ tags }: { tags: readonly string[] }) {
  return (
    <div className="project-tags">
      {tags.map((tag) => <span key={tag}>{tag}</span>)}
    </div>
  );
}
