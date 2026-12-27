import LightMode from '../../views/LightMode';
import { metadataFor } from '../../metadata';

export const metadata = metadataFor('/light-mode');

export default function Page() {
  return <LightMode />;
}
