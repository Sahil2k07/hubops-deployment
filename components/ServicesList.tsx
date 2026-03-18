import type { Service } from "@/services/ourServices";
import ErrorState from "./ErrorState";
import ServiceCard from "./ServicesCard";
import getServices from "@/services/ourServices";

async function ServicesList() {
  let services: Service[];

  try {
    services = [
      {
        id: 1,
        title: "Brand Strategy & Positioning",
        description:
          "Define a clear brand identity, positioning, and messaging framework that helps B2B companies stand out in competitive markets.",
      },
      {
        id: 2,
        title: "Website Design & Development",
        description:
          "Design and build high-performance, conversion-focused websites tailored for B2B audiences and optimized for scalability.",
      },
      {
        id: 3,
        title: "B2B Lead Generation",
        description:
          "Implement targeted digital campaigns and funnels to attract qualified prospects and convert them into high-value business leads.",
      },
      {
        id: 4,
        title: "Marketing Automation & CRM Integration",
        description:
          "Streamline marketing and sales processes by integrating CRM systems and automation tools for better lead nurturing and tracking.",
      },
      {
        id: 5,
        title: "Content Marketing Strategy",
        description:
          "Develop strategic content plans including blogs, whitepapers, and case studies to build authority and drive inbound traffic.",
      },
      {
        id: 6,
        title: "Search Engine Optimization (SEO)",
        description:
          "Optimize websites and content to improve organic visibility, attract relevant traffic, and increase long-term digital growth.",
      },
      {
        id: 7,
        title: "Performance Marketing",
        description:
          "Manage paid advertising campaigns across search and social platforms to generate measurable ROI and accelerate growth.",
      },
      {
        id: 8,
        title: "Brand Identity & Visual Design",
        description:
          "Create cohesive brand systems including logos, design guidelines, and visual assets to ensure consistent brand communication.",
      },
    ];
  } catch {
    return <ErrorState />;
  }

  if (!services.length) {
    return (
      <p className="empty-notice" role="status">
        No services available at the moment. Check back soon.
      </p>
    );
  }

  return (
    <section className="services-grid" aria-label="Available services">
      {services.map((service) => (
        <ServiceCard key={service.id} service={service} />
      ))}
    </section>
  );
}

export default ServicesList;
