import Home from '../views/Home';
import { metadataFor } from '../metadata';

export const metadata = metadataFor('/');

export default function Page() {
  return <Home />;
}
