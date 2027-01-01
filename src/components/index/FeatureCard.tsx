export interface FeatureCardProps {
  title: string;
  desc: string;
  tags: string[];
}

export default function FeatureCard({ title, desc, tags }: FeatureCardProps) {
  return (
    <div className="text-center lg:text-left">
      <h2 className="text-balance text-[clamp(1.5rem,3.2vw,2.9rem)] font-bold leading-tight tracking-tight">{title}</h2>
      <p className="mx-auto mt-3 max-w-md text-pretty leading-relaxed text-slate-300 lg:mt-5 lg:text-lg">{desc}</p>
      <ul className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-primary lg:mt-6 lg:justify-start">
        {tags.map(tag => <li key={tag}>{tag}</li>)}
      </ul>
    </div>
  );
}
