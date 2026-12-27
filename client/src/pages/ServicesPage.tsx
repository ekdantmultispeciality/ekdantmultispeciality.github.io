import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/data";

const ServicesPage = () => {
  return (
    <section className="py-12 md:py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8 md:mb-12">
          <h1 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-900 mb-3">
            Dental & Medical Services in Sanpada, Navi Mumbai
          </h1>
          <p className="text-gray-600 text-sm md:text-base">
            Complete dental and medical care under one roof at Ekdant Multi Speciality and Implant Center
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Link
              key={service.id}
              href={`/services/${service.slug}/`}
              className="group flex flex-col bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow"
            >
              <h2 className="font-heading font-semibold text-gray-900 text-lg mb-2 group-hover:text-primary transition-colors">
                {service.title}
              </h2>
              <p className="text-gray-600 text-sm flex-grow">{service.seoDescription}</p>
              <span className="flex items-center text-primary text-sm font-medium mt-4">
                Learn more <ArrowRight className="h-4 w-4 ml-1" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesPage;
