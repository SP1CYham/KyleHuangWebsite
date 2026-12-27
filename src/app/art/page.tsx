import Art from '../../views/Art';
import { metadataFor } from '../../metadata';

export const metadata = metadataFor('/art');

export default function Page() {
  return <Art />;
}
