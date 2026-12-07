import { useEffect, useState } from 'react';
import Reveal from './Reveal';

/* ─── Projects Data ─────────────────────────────────────── */
const projects = [
  {
    id: 'event-eea',
    title: 'Event EEA',
    tag: 'Corporate Event',
    images: [
      '/events-optimized/eea/DSC07108.webp',
      '/events-optimized/eea/DSC07122.webp',
      '/events-optimized/eea/DSC07123.webp',
      '/events-optimized/eea/DSC07130.webp',
      '/events-optimized/eea/DSC07134.webp',
      '/events-optimized/eea/DSC07135.webp',
      '/events-optimized/eea/DSC07140.webp',
      '/events-optimized/eea/DSC07149.webp',
      '/events-optimized/eea/DSC07157.webp',
      '/events-optimized/eea/DSC07163.webp',
      '/events-optimized/eea/DSC07167.webp',
      '/events-optimized/eea/DSC07170.webp',
      '/events-optimized/eea/DSC07175.webp',
      '/events-optimized/eea/DSC07180.webp',
      '/events-optimized/eea/DSC07183.webp',
      '/events-optimized/eea/DSC07191.webp',
      '/events-optimized/eea/DSC07224.webp',
      '/events-optimized/eea/DSC07286.webp',
      '/events-optimized/eea/DSC07287.webp',
      '/events-optimized/eea/DSC07298.webp',
      '/events-optimized/eea/DSC07304.webp',
      '/events-optimized/eea/DSC07389.webp',
      '/events-optimized/eea/DSC07409.webp',
      '/events-optimized/eea/DSC07412.webp',
      '/events-optimized/eea/DSC07413.webp',
      '/events-optimized/eea/DSC07422.webp',
      '/events-optimized/eea/DSC07424.webp',
      '/events-optimized/eea/DSC07450.webp',
      '/events-optimized/eea/DSC07461.webp',
      '/events-optimized/eea/DSC07475.webp',
      '/events-optimized/eea/DSC07479.webp',
      '/events-optimized/eea/DSC07488.webp',
      '/events-optimized/eea/DSC07489.webp',
      '/events-optimized/eea/DSC07498.webp',
      '/events-optimized/eea/DSC07499.webp',
      '/events-optimized/eea/DSC07511.webp',
      '/events-optimized/eea/DSC07513.webp',
      '/events-optimized/eea/DSC07517.webp',
      '/events-optimized/eea/DSC07524.webp',
      '/events-optimized/eea/DSC07525.webp',
      '/events-optimized/eea/DSC07529.webp',
      '/events-optimized/eea/DSC07543.webp',
      '/events-optimized/eea/DSC07585.webp',
      '/events-optimized/eea/DSC07594.webp',
      '/events-optimized/eea/DSC07598.webp',
      '/events-optimized/eea/DSC07599.webp',
      '/events-optimized/eea/DSC07600.webp',
      '/events-optimized/eea/DSC07601.webp',
    ],
  },
  {
    id: 'clinic',
    title: 'Clinic',
    tag: 'Commercial Photography',
    images: [
      '/clinic/DSC06421.JPG',
      '/clinic/DSC06430.JPG',
    ],
  },
  {
    id: 'deloitte',
    title: 'Deloitte',
    tag: 'Corporate Event',
    images: [
      '/events/deloitte/2026_10_21_00_22_IMG_7396.JPEG',
      '/events/deloitte/2026_10_21_00_22_IMG_7397.JPEG',
      '/events/deloitte/2026_10_21_00_22_IMG_7403.JPEG',
      '/events/deloitte/2026_10_21_00_37_IMG_7400.JPEG',
      '/events/deloitte/2026_10_21_00_38_IMG_7404.JPEG',
      '/events/deloitte/2026_10_21_00_38_IMG_7412.JPEG',
      '/events/deloitte/2026_10_21_00_42_IMG_7406.JPEG',
      '/events/deloitte/2026_10_21_00_47_IMG_7407.JPEG',
      '/events/deloitte/2026_10_21_00_48_IMG_7414.JPEG',
      '/events/deloitte/2026_10_21_00_49_IMG_7415.JPEG',
      '/events/deloitte/2026_10_21_00_53_IMG_7409.JPEG',
      '/events/deloitte/2026_10_21_01_01_IMG_7408.JPEG',
      '/events/deloitte/2026_10_21_01_02_IMG_7417.JPEG',
      '/events/deloitte/2026_10_21_01_10_IMG_7398.JPEG',
      '/events/deloitte/2026_10_21_01_16_IMG_7399.JPEG',
      '/events/deloitte/2026_10_21_01_21_IMG_7411.JPEG',
      '/events/deloitte/2026_10_21_01_23_IMG_7401.JPEG',
      '/events/deloitte/2026_10_21_01_26_IMG_7416.JPEG',
      '/events/deloitte/2026_10_21_01_27_IMG_7405.JPEG',
      '/events/deloitte/2026_10_21_01_28_IMG_7410.JPEG',
      '/events/deloitte/2026_10_21_01_38_IMG_7413.JPEG',
      '/events/deloitte/2026_10_21_01_46_IMG_7418.JPEG',
      '/events/deloitte/2026_10_21_01_47_IMG_7419.JPEG',
      '/events/deloitte/2026_10_21_01_52_IMG_7402.JPEG',
    ],
  },
  {
    id: 'telecom-eg',
    title: 'Telecom EG',
    tag: 'Corporate Event',
    images: [
      '/events/telecom-eg/DSC08511.JPG',
      '/events/telecom-eg/DSC08513.JPG',
      '/events/telecom-eg/DSC08562.JPG',
      '/events/telecom-eg/DSC08569.JPG',
      '/events/telecom-eg/DSC08623.JPG',
      '/events/telecom-eg/DSC08626.JPG',
      '/events/telecom-eg/DSC08702.JPG',
      '/events/telecom-eg/DSC08709.JPG',
      '/events/telecom-eg/DSC08719.JPG',
      '/events/telecom-eg/DSC08870.JPG',
      '/events/telecom-eg/DSC08880.JPG',
      '/events/telecom-eg/DSC08897.JPG',
      '/events/telecom-eg/DSC08926.JPG',
      '/events/telecom-eg/DSC08961.JPG',
      '/events/telecom-eg/DSC08984.JPG',
      '/events/telecom-eg/DSC08995.JPG',
      '/events/telecom-eg/DSC09012.JPG',
      '/events/telecom-eg/DSC09018.JPG',
      '/events/telecom-eg/DSC09078.JPG',
      '/events/telecom-eg/DSC09292.JPG',
      '/events/telecom-eg/DSC09340.JPG',
      '/events/telecom-eg/DSC09347.JPG',
      '/events/telecom-eg/DSC09376.JPG',
      '/events/telecom-eg/DSC09471.JPG',
      '/events/telecom-eg/DSC09473.JPG',
      '/events/telecom-eg/DSC09488.JPG',
      '/events/telecom-eg/DSC09515.JPG',
      '/events/telecom-eg/DSC09554.JPG',
      '/events/telecom-eg/DSC09569.JPG',
      '/events/telecom-eg/DSC09581.JPG',
      '/events/telecom-eg/DSC09591.JPG',
    ],
  },
];

const optimizedImage = (src) => src
  .replace('/events/', '/events-optimized/')
  .replace('/clinic/', '/clinic-optimized/')
  .replace(/\.(jpe?g)$/i, '.webp');
/* ─── Project folders ──────────────────────────────────── */
function ProjectCard({ project, onOpen }) {
  return (
    <button className="ev-card" onClick={() => onOpen(project)} aria-haspopup="dialog">
      <span className="ev-card-preview" aria-hidden="true">
        {project.images.slice(0, 4).map(src => (
          <img key={src} src={optimizedImage(src)} alt="" loading="lazy" decoding="async" />
        ))}
        <span className="ev-card-count">{project.images.length} photos</span>
      </span>
      <span className="ev-card-info">
        <span className="ev-card-tag">{project.tag}</span>
        <span className="ev-card-title" role="heading" aria-level="3">{project.title}</span>
      </span>
      <span className="ev-card-open">Open project <span aria-hidden="true">&rarr;</span></span>
    </button>
  );
}

function ProjectGallery({ project, onClose }) {
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (selectedImage !== null) setSelectedImage(null);
        else onClose();
      }
      if (selectedImage !== null && event.key === 'ArrowLeft') {
        setSelectedImage(index => (index - 1 + project.images.length) % project.images.length);
      }
      if (selectedImage !== null && event.key === 'ArrowRight') {
        setSelectedImage(index => (index + 1) % project.images.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, project.images.length, selectedImage]);

  return (
    <div className="ev-modal-backdrop" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <section className="ev-modal" role="dialog" aria-modal="true" aria-labelledby="ev-modal-title">
        <header className="ev-modal-header">
          <div>
            <span className="ev-card-tag">{project.tag} / {project.images.length} photos</span>
            <h2 className="ev-modal-title" id="ev-modal-title">{project.title}</h2>
          </div>
          <button className="ev-modal-close" type="button" onClick={onClose} aria-label="Close project gallery" autoFocus>&times;</button>
        </header>
        <div className="ev-folder-grid">
          {project.images.map((src, index) => (
            <button
              key={src}
              type="button"
              className="ev-folder-photo-button"
              onClick={() => setSelectedImage(index)}
              aria-label={`View ${project.title} photo ${index + 1} full screen`}
            >
              <img
                src={optimizedImage(src)}
                alt={`${project.title}, photo ${index + 1}`}
                className="ev-folder-photo"
                loading={index < 8 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </button>
          ))}
        </div>
      </section>
      {selectedImage !== null && (
        <div
          className="ev-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} photo ${selectedImage + 1} of ${project.images.length}`}
          onClick={(event) => event.target === event.currentTarget && setSelectedImage(null)}
        >
          <button className="ev-lightbox-close" type="button" onClick={() => setSelectedImage(null)} aria-label="Close full screen photo">&times;</button>
          {project.images.length > 1 && (
            <>
              <button className="ev-lightbox-nav ev-lightbox-prev" type="button" onClick={() => setSelectedImage(index => (index - 1 + project.images.length) % project.images.length)} aria-label="Previous photo">&larr;</button>
              <button className="ev-lightbox-nav ev-lightbox-next" type="button" onClick={() => setSelectedImage(index => (index + 1) % project.images.length)} aria-label="Next photo">&rarr;</button>
            </>
          )}
          <img className="ev-lightbox-image" src={optimizedImage(project.images[selectedImage])} alt={`${project.title}, photo ${selectedImage + 1}`} />
          <span className="ev-lightbox-count">{selectedImage + 1} / {project.images.length}</span>
        </div>
      )}
    </div>
  );
}

export default function Events() {
  const [activeProject, setActiveProject] = useState(null);
  const closeGallery = () => setActiveProject(null);

  return (
    <section className="section events-section" id="events">
      <div className="container">
        <Reveal direction="up">
          <div className="section-header">
            <p className="section-eyebrow center">Live Events</p>
            <h2 className="section-title">Event <em>Photography</em></h2>
            <p className="section-desc">
              From intimate gatherings to grand productions,<br />
              capturing the unrepeatable energy of human experience.
            </p>
          </div>
        </Reveal>

        <div className="ev-grid">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} onOpen={setActiveProject} />
          ))}
        </div>
      </div>

      {activeProject && <ProjectGallery project={activeProject} onClose={closeGallery} />}
    </section>
  );
}
