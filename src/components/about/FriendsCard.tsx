export interface FriendItem {
  name: string;
  url: string;
  desc: string;
}

export interface FriendsCardProps {
  title: string;
  items: FriendItem[];
}

export default function FriendsCard({ title, items }: FriendsCardProps) {
  if (!items.length) return null;
  return (
    <section className="border-t py-8">
      <h2 className="mb-4 text-xl font-semibold">{title}</h2>
      <div className="space-y-3">
        {items.map(f => (
          <div key={f.url} className="flex flex-col gap-x-4 gap-y-1 text-sm leading-relaxed sm:flex-row">
            <a href={f.url} target="_blank" rel="noopener" className="shrink-0 font-semibold text-primary underline-offset-4 hover:underline">{f.name}</a>
            <span className="text-muted-foreground">{f.desc}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
