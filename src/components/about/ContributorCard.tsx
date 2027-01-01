export interface ContributorCardProps {
  avatarUrl: string;
  login: string;
  contributionLabel: string;
  htmlUrl: string;
}

export default function ContributorCard({
  avatarUrl, login, contributionLabel, htmlUrl,
}: ContributorCardProps) {
  return (
    <a href={htmlUrl} target="_blank" rel="noopener" className="flex items-center gap-3 py-1 hover:text-primary">
      <img src={avatarUrl} alt="" loading="lazy" decoding="async" width={44} height={44} className="size-11 shrink-0 rounded-full object-cover" />
      <span className="min-w-0">
        <span className="block text-sm font-semibold">{login}</span>
        <span className="mt-1 block text-xs text-muted-foreground">{contributionLabel}</span>
      </span>
    </a>
  );
}
