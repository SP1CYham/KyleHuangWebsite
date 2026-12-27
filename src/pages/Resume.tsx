import asset from '../asset';
import usePageTitle from '../usePageTitle';

export default function Resume() {
  usePageTitle('resume');

  return (
    <div style={{ height: '100vh' }}>
      <embed src={asset('KyleHuangResume.pdf')} type="application/pdf" width="100%" height="100%" />
    </div>
  );
}
