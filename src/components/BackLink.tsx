import Link from 'next/link';

export default function BackLink({ to, text }: { to: string; text: string }) {
  return (
    <div className="mt-3 mb-6 text-center">
      <Link href={to} scroll={false}>
        <button>{text}</button>
      </Link>
    </div>
  );
}
