import { Link, useParams } from "wouter";
import { ChevronRight, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import SectionLink from "@/components/shared/SectionLink";
import NotFound from "@/pages/not-found";
import FaqList from "@/components/shared/FaqList";
import PriceTable from "@/components/shared/PriceTable";
import { clinicInfo, services } from "@/lib/data";
import { serviceFaqs } from "@/lib/faqs";
import { servicePrices } from "@/lib/prices";
import { serviceHeading } from "@/lib/seo";

// Shows "Label: explanation" with the label in bold
const ContentItem = ({ text }: { text: string }) => {
  const match = text.match(/^([^:.]{2,60}):\s(.+)$/);
  if (!match) return <>{text}</>;
  return (
    <>
      <strong className="font-semibold text-gray-900">{match[1]}:</strong> {match[2]}
    </>
  );
};

const ServicePage = () => {
  const { slug } = useParams();
  const service = services.find((item) => item.slug === slug);

  if (!service) return <NotFound />;

  const faqs = serviceFaqs[service.slug];
  const prices = servicePrices[service.slug];
  const otherServices = services.filter((item) => item.id !== service.id);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="max-w-4xl mx-auto">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-primary">Home</Link>
          <ChevronRight className="h-4 w-4" />
          <Link href="/services/" className="hover:text-primary">Services</Link>
          <ChevronRight className="h-4 w-4" />
          <span aria-current="page" className="text-gray-900">{service.title}</span>
        </nav>

        <h1 className="font-heading text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          {serviceHeading(service)}
        </h1>
        <p className="text-gray-600 md:text-lg mb-8">{service.description}</p>

        {service.image && (
          // Fixed height, so the text below does not move when the image loads
          <div className="h-56 md:h-80 flex items-center justify-center mb-8">
            <img
              src={service.image}
              alt={`${service.title} at Ekdant, Navi Mumbai`}
              // React 18 only passes the lowercase name through to the browser
              {...{ fetchpriority: "high" }}
              className="max-w-full max-h-full rounded-xl"
            />
          </div>
        )}

        {service.detailedDescription.sections.map((section) => (
          <section key={section.title} className="mb-8">
            <h2 className="font-heading text-xl md:text-2xl font-semibold text-primary mb-3">{section.title}</h2>
            {section.content.length === 1 ? (
              <p className="text-gray-700 leading-relaxed">{section.content[0]}</p>
            ) : (
              <ul className="space-y-2 text-gray-700 leading-relaxed">
                {section.content.map((item) => (
                  <li key={item}>
                    <ContentItem text={item} />
                  </li>
                ))}
              </ul>
            )}
          </section>
        ))}

        {prices && (
          <section className="mb-8">
            <h2 className="font-heading text-xl md:text-2xl font-semibold text-primary mb-4">Price guide</h2>
            <PriceTable prices={prices} />
          </section>
        )}

        {faqs && (
          <section className="mb-8">
            <h2 className="font-heading text-xl md:text-2xl font-semibold text-primary mb-4">Common questions</h2>
            <FaqList faqs={faqs} />
          </section>
        )}

        <div className="bg-primary/5 rounded-lg p-6 text-center my-10">
          <h2 className="text-xl font-semibold mb-2">Book a visit at our Sanpada clinic</h2>
          <p className="mb-4 text-gray-700">
            Office No 8 and 9, 1st Floor, Gami Terra, Sector-6, Sanpada, Navi Mumbai - 400 705
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Button asChild>
              <SectionLink section="book-appointment">Book Appointment</SectionLink>
            </Button>
            <Button variant="outline" asChild>
              <a href={`tel:${clinicInfo.phoneNumber}`}>
                <Phone className="h-4 w-4 mr-2" /> +91 79001 39417
              </a>
            </Button>
          </div>
        </div>

        <h2 className="font-heading text-xl font-semibold text-gray-900 mb-4">Our other services</h2>
        <ul className="flex flex-wrap gap-2">
          {otherServices.map((item) => (
            <li key={item.id}>
              <Link
                href={`/services/${item.slug}/`}
                className="inline-block bg-primary/10 text-primary text-sm font-medium px-3 py-1.5 rounded-full hover:bg-primary/20 transition-colors"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ServicePage;
