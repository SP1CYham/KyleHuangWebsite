import Resume from '../../views/Resume';
import { metadataFor } from '../../metadata';

export const metadata = metadataFor('/resume');

export default function Page() {
  return <Resume />;
}
