/** Lists missing content while developing. `items` is empty in production builds. */
const TodoNotes = ({ items }: { items: string[] }) =>
  items.length > 0 && (
    <ul className="mt-4 rounded-lg border border-dashed border-control p-3 text-base text-muted">
      {items.map((item) => (
        <li key={item}>TODO: {item}</li>
      ))}
    </ul>
  );

export default TodoNotes;
