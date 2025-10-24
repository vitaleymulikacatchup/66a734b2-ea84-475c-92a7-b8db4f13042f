import React from 'react';

const Services = () => {
  const services = [
    {
      title: 'talent/athlete management',
      description: 'handling everything from public relations to career management to endorsements to contract negotiations, RPRT manages elite talent and athletes in a variety of different market niches.'
    },
    {
      title: 'film/tv/ugc production',
      description: 'utilizing our vast database of talent, brands and studio contacts, RPRT packages and produces an array of TV/film/User Generated projects that integrate our expertise in branded content.'
    },
    {
      title: 'pr/product placement',
      description: 'with a reputation spanning almost a decade as the "go to" source for placing cool products in film, tv, music videos, print, web and on celebrities, RPRT manages select client\'s for both placement and public relations.'
    },
    {
      title: 'brand development & consulting',
      description: 'having years of branding experience, RPRT can help advise your company on how to infiltrate the Hollywood landscape and grow exponentially from a marketing standpoint, while drawing upon our tremendous contacts to build infrastructure to complement your growth.'
    },
    {
      title: 'events',
      description: 'whether it is a red carpet blowout to a product launch to a private event, RPRT has experience in developing robust events from concept to completion. As producers of a successful fashion showcase and having done countless launches and red carpets, let RPRT handle your event so your guests have an incredible time and the entire world can experience it through media coverage.'
    },
    {
      title: 'micro pr/social media marketing',
      description: 'twitter, facebook, instagram, tiktok...it\'s enough to drive anyone crazy to keep up. RPRT has handled social networking campaigns and services for a myriad of clients with some tremendous results. If you are not integrating social networking into your business plan, you are truly missing an amazing opportunity to promote your company directly to your consumer.'
    }
  ];

  return (
    <section className="bg-rprt-dark text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left Column - Title */}
          <div className="lg:sticky lg:top-16 lg:self-start">
            <h2 className="text-xl md:text-2xl font-bold uppercase tracking-wider mb-8">
              WHAT WE DO
            </h2>
          </div>
          
          {/* Right Column - Services */}
          <div className="space-y-12">
            {services.map((service, index) => (
              <div key={index} className="">
                <h3 className="text-lg font-bold mb-4 text-white">
                  {service.title}
                </h3>
                <p className="text-gray-300 leading-relaxed text-sm md:text-base">
                  {service.description}
                </p>
              </div>
            ))}
            
            {/* Contact CTA */}
            <div className="pt-8 border-t border-gray-700">
              <p className="text-gray-300 text-sm md:text-base">
                for our complete client roster please contact us: 
                <a href="mailto:info@rp-rt.com" className="text-white font-semibold hover:text-rprt-red transition-colors">
                  info@rp-rt.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;