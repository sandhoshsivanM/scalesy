import { Seo } from '@/components/Seo';
import { LegalDoc } from '@/components/LegalDoc';
import { privacy } from '@/data/legal';

export default function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Policy — Scalesy"
        description="What Scalesy collects when you enquire, who processes it, and how to ask us to correct or delete it."
        path="/privacy"
      />
      <LegalDoc doc={privacy} />
    </>
  );
}
