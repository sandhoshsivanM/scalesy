import { Seo } from '@/components/Seo';
import { LegalDoc } from '@/components/LegalDoc';
import { terms } from '@/data/legal';

export default function Terms() {
  return (
    <>
      <Seo
        title="Terms of Use — Scalesy"
        description="The terms on which the Scalesy website is provided, including how to read the results shown in our case studies."
        path="/terms"
      />
      <LegalDoc doc={terms} />
    </>
  );
}
