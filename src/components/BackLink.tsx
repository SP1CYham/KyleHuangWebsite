import { Link } from 'react-router-dom';

export default function BackLink({ to, text }: { to: string; text: string }) {
  return (
    <div className="mt-3 mb-6 text-center">
      <Link to={to}>
        <button>{text}</button>
      </Link>
    </div>
  );
}
