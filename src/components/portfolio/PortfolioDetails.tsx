import { useParams, useNavigate, Navigate } from 'react-router-dom';
import { projects } from '../../data/projects';
import { MoveLeft } from 'lucide-react';

export function PortfolioDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const projectIndex = projects.findIndex((p) => p.id === id);

  if (projectIndex === -1) {
    return <Navigate to="/portfolio" replace />;
  }

  const project = projects[projectIndex];
  // Determine next project (wrap around to first project if current is last)
  const nextProject = projects[(projectIndex + 1) % projects.length];

  const handleBack = () => {
    navigate('/portfolio');
  };

  const handleNext = () => {
    navigate(`/portfolio/${nextProject.id}`);
  };

  return (
    <main className="bg-white min-h-screen">
      <div className="w-full bg-[#F5F5FD] ">
        <div className="p-6 lg:p-[48px] max-w-[1200px] mx-auto ">
          {/* Back Button */}
          <button
            onClick={handleBack}
            className="flex items-center gap-2 text-sm text-primary-100 transition-colors mb-8 cursor-pointer"
          >
            <MoveLeft />
            Back
          </button>
          {/* Hero Image */}
          <div className="overflow-hidden rounded-[24px] mb-8 max-w-[1200px] mx-auto">
            <picture className="block">
              {project.imageMobile && (
                <source media="(max-width: 767px)" srcSet={project.imageMobile} />
              )}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto object-cover"
              />
            </picture>
          </div>

          {/* Project Meta */}
          <div className="flex flex-col gap-3 text-xs md:text-sm mb-12 bg-primary-50/30 p-4 md:p-6 rounded-[24px]">
            <div className="grid grid-cols-[100px_1fr] md:grid-cols-[150px_1fr] gap-4">
              <span className="font-bold text-primary-100 text-base lg:text-[17px]">
                Client:
              </span>
              <span className="text-base lg:text-[17px] text-grey-900">
                {project.title}
              </span>
            </div>
            <div className="grid grid-cols-[100px_1fr] md:grid-cols-[150px_1fr] gap-4">
              <span className="font-bold text-primary-100 text-base lg:text-[17px]">
                Scope of Work:
              </span>
              <span className="text-base lg:text-[17px] text-grey-900">
                {project.scope}
              </span>
            </div>
          </div>
        </div>
      </div>
      <div className="w-full">
        {/* Content Sections */}
        <div className="p-6 lg:px-[48px] lg:pb-[48px] w-full max-w-[1200px] mx-auto">
          {/* Section 1: Text only */}
          <div className="mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-grey-900 mb-4">
              The Challenge
            </h2>
            <div className="space-y-4">
              {project.challenge.map((paragraph, index) => (
                <p key={index} className="text-slate-600 leading-7">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Section 2: Full width image */}
          {project.detailImages[0] && (
            <div className="overflow-hidden rounded-[24px] max-w-[1100px] mx-auto">
              <picture className="block">
                {project.detailImagesMobile?.[0] && (
                  <source
                    media="(max-width: 767px)"
                    srcSet={project.detailImagesMobile[0]}
                  />
                )}
                <img
                  src={project.detailImages[0]}
                  alt={`${project.title} detail 1`}
                  className="w-full h-auto object-cover"
                />
              </picture>
            </div>
          )}

          {/* Section 3: Split text and image */}
          <div className="my-[48px]">
            <h2 className="text-2xl md:text-3xl font-bold text-grey-900 mb-4">
              Our Approach & Solution
            </h2>

            {project.detailImages[1] && (
              <div className="md:float-right w-full md:w-[45%] lg:w-1/2 overflow-hidden rounded-[24px] mb-6 md:mb-4 md:ml-8 lg:ml-12 mt-2">
                <picture className="block">
                  {project.detailImagesMobile?.[1] && (
                    <source
                      media="(max-width: 767px)"
                      srcSet={project.detailImagesMobile[1]}
                    />
                  )}
                  <img
                    src={project.detailImages[1]}
                    alt={`${project.title} detail 2`}
                    className={`w-full h-auto object-cover ${project.preserveDetailImageRatio ? '' : 'md:h-[300px] lg:h-[360px]'}`}
                  />
                </picture>
              </div>
            )}

            {project.approach.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === 0 ? 'text-grey-800 leading-7' : 'text-grey-800 mt-6 leading-7'
                }
              >
                {paragraph}
              </p>
            ))}
            <div className="clear-both"></div>
          </div>

          {/* Section 4: Split image and image */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-[48px]">
            {project.detailImages[2] && (
              <div className="overflow-hidden rounded-[24px]">
                <picture className="block">
                  {project.detailImagesMobile?.[2] && (
                    <source
                      media="(max-width: 767px)"
                      srcSet={project.detailImagesMobile[2]}
                    />
                  )}
                  <img
                    src={project.detailImages[2]}
                    alt={`${project.title} detail 3`}
                    className={`w-full h-auto object-cover ${project.preserveDetailImageRatio ? '' : 'md:h-[320px]'}`}
                  />
                </picture>
              </div>
            )}
            {project.detailImages[3] && (
              <div className="overflow-hidden rounded-[24px]">
                <picture className="block">
                  {project.detailImagesMobile?.[3] && (
                    <source
                      media="(max-width: 767px)"
                      srcSet={project.detailImagesMobile[3]}
                    />
                  )}
                  <img
                    src={project.detailImages[3]}
                    alt={`${project.title} detail 4`}
                    className={`w-full h-auto object-cover ${project.preserveDetailImageRatio ? '' : 'md:h-[320px]'}`}
                  />
                </picture>
              </div>
            )}
          </div>

          {/* Section 5: Video Player */}
          {project.videoLink && (
            <div className="relative overflow-hidden rounded-[24px] mb-10 w-full h-[300px] md:h-[400px]">
              <iframe
                src={project.videoLink}
                title={`${project.title} video`}
                className="absolute top-0 left-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          )}
        </div>
      </div>

      {/* See Next Project */}
      <section className="bg-[#F5F5FD] w-full">
        <div className="p-6 lg:p-[48px] w-full max-w-[1200px] mx-auto">
          <p className="font-semibold text-base lg:text-[22px] text-primary-100 mb-3">
            See Next Project
          </p>
          <button
            onClick={handleNext}
            className="relative overflow-hidden rounded-[24px] w-full md:aspect-[16/7] cursor-pointer group text-left border border-transparent"
          >
            <picture className="block">
              {nextProject.imageMobile && (
                <source media="(max-width: 767px)" srcSet={nextProject.imageMobile} />
              )}
              <img
                src={nextProject.image}
                alt={nextProject.title}
                className="w-full h-auto md:h-full object-cover transition-all duration-500 group-hover:scale-105 md:group-hover:blur-md"
              />
            </picture>

            <div className="opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
              <div className="absolute inset-0 bg-white/20 transition-colors duration-300" />

              <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full border border-white/50 bg-white/10 backdrop-blur-sm">
                <span className="text-[10px] md:text-xs font-medium text-white tracking-wide drop-shadow-md">
                  {nextProject.category} • {nextProject.year}
                </span>
              </div>

              <div className="absolute bottom-6 left-6 text-left drop-shadow-md">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-1">
                  {nextProject.title}
                </h3>
                <p className="text-sm md:text-base text-white/90">{nextProject.quote}</p>
              </div>
            </div>
          </button>
        </div>
      </section>
    </main>
  );
}
