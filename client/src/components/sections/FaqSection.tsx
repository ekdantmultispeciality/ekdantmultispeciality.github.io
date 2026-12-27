import FaqList from "@/components/shared/FaqList";
import { homeFaqs } from "@/lib/faqs";

const FaqSection = () => (
  <section id="faqs" className="py-12 md:py-20 bg-white">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-900 text-center mb-8 md:mb-12">
          Visiting Our Clinic in Sanpada
        </h2>
        <FaqList faqs={homeFaqs} />
      </div>
    </div>
  </section>
);

export default FaqSection;
