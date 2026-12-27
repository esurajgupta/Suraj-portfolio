const Tags = ({ items }: { items: string[] }) => (
  <ul aria-label="Technologies" className="flex flex-wrap gap-2">
    {items.map((item) => (
      <li key={item} className="rounded-md bg-raised px-2.5 py-0.5 text-base">
        {item}
      </li>
    ))}
  </ul>
);

export default Tags;
