import type { Faq } from "@/lib/faqs";

const FaqList = ({ faqs }: { faqs: Faq[] }) => (
  <dl className="space-y-4">
    {faqs.map((faq) => (
      <div key={faq.question} className="bg-white rounded-xl border border-gray-200 p-5">
        <dt className="font-heading font-semibold text-gray-900 mb-2">{faq.question}</dt>
        <dd className="text-gray-700 leading-relaxed">{faq.answer}</dd>
      </div>
    ))}
  </dl>
);

export default FaqList;
