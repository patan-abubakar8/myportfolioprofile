import React from 'react';

const Contact = () => {
  const contactDetails = [
    {
      title: 'Email Address',
      value: 'patan.abubakar.2002@gmail.com',
      subValue: 'Available for inquiries and opportunities',
      icon: 'fa-solid fa-envelope',
      actionUrl: 'https://mail.google.com/mail/?view=cm&fs=1&to=patan.abubakar.2002@gmail.com',
      actionLabel: 'Send Email'
    },
    {
      title: 'Phone Number',
      value: '+91 73307 27902',
      subValue: 'Monday - Friday, 9am - 6pm IST',
      icon: 'fa-solid fa-phone',
      actionUrl: 'tel:+917330727902',
      actionLabel: 'Call Now'
    },
    {
      title: 'Current Location',
      value: 'Andhra Pradesh, India',
      subValue: 'Open to relocation & remote roles',
      icon: 'fa-solid fa-location-dot',
      actionUrl: 'https://maps.google.com/?q=Andhra+Pradesh+India',
      actionLabel: 'View on Maps'
    }
  ];

  return (
    <div className="flex flex-col gap-10">
      
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-normal text-white">
          Get in <span className="text-emerald-500">Touch</span>
        </h1>
        <p className="text-gray-400 mt-2 text-base">
          Let's discuss full-stack opportunities, backend systems, or engineering partnerships.
        </p>
      </div>

      {/* Main Container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-12">
        {contactDetails.map((detail, idx) => (
          <div 
            key={idx} 
            className="glass-effect rounded-2xl p-6 flex flex-col justify-between items-start hover:border-emerald-500/20 transition-all duration-300 group"
          >
            <div className="w-full">
              {/* Icon Container */}
              <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 mb-5 group-hover:scale-110 transition-transform">
                <i className={`${detail.icon} text-lg`}></i>
              </div>
              
              <h3 className="text-lg font-medium text-white mb-1">{detail.title}</h3>
              <p className="text-gray-300 text-sm font-medium mb-1 break-all select-all">
                {detail.value}
              </p>
              <p className="text-gray-500 text-xs leading-normal mb-6">
                {detail.subValue}
              </p>
            </div>
            
            <a 
              href={detail.actionUrl}
              target={detail.actionUrl.startsWith('http') ? '_blank' : '_self'}
              rel="noreferrer"
              className="w-full flex items-center justify-center gap-2 border border-zinc-700 hover:border-emerald-500/50 hover:bg-emerald-500/5 text-gray-200 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer text-center"
            >
              {detail.actionLabel}
            </a>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Contact;
