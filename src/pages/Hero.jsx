import React from 'react';

const Hero = () => {
  return (
    <div className="row g-4 mt-1" id="hero">
      <div className="col-12">
         {/* Welcome / Hero Banner */}
         <div className="glass-card p-5 d-flex flex-column justify-content-center position-relative overflow-hidden" style={{ minHeight: '30vh' }}>
            <div className="z-1">
              <h1 className="display-4 fw-bold mb-2">Welcome in, Patan Abubakar</h1>
              <p className="fs-4 text-muted mb-4 d-flex align-items-center gap-2">
                <i className="bi bi-laptop"></i> Software Engineer
              </p>
              
              <div className="d-flex gap-3 flex-wrap align-items-center mt-3">
                 <div className="glass-card px-4 py-3 d-flex align-items-center gap-3">
                    <div className="bg-dark text-white rounded-circle d-flex align-items-center justify-content-center" style={{width: '48px', height: '48px'}}>
                       <i className="bi bi-briefcase fs-4"></i>
                    </div>
                    <div>
                      <h4 className="mb-0 fw-bold">Full Stack</h4>
                      <small className="text-muted">Development</small>
                    </div>
                 </div>
                 <div className="glass-card px-4 py-3 d-flex align-items-center gap-3">
                    <div className="bg-yellow text-dark rounded-circle d-flex align-items-center justify-content-center" style={{width: '48px', height: '48px'}}>
                       <i className="bi bi-server fs-4"></i>
                    </div>
                    <div>
                      <h4 className="mb-0 fw-bold">Backend</h4>
                      <small className="text-muted">Systems Architecture</small>
                    </div>
                 </div>
              </div>
            </div>
            {/* Ambient background blur */}
            <div className="position-absolute rounded-circle bg-yellow opacity-25 filter-blur" style={{width: '300px', height: '300px', top: '-100px', right: '5%'}}></div>
         </div>
      </div>
    </div>
  );
};

export default Hero;
