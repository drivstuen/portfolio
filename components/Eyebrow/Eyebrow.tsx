interface Props {
  children: React.ReactNode;
}

export function Eyebrow({ children }: Props) {
  return (
    <p className="font-mono text-xs uppercase tracking-widest text-zinc-500">
      {children}
    </p>
  );
}
