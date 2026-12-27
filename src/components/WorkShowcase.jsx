import Events from './Events';
import Reels from './Reels';

const choices = [
  {
    id: 'events',
    title: 'Photography',
    description: 'Still moments, stories, and event galleries.',
    number: '01',
  },
  {
    id: 'reels',
    title: 'Reels',
    description: 'Cinematic motion made for every screen.',
    number: '02',
  },
];

export default function WorkShowcase({ path, onNavigate }) {
  const activeWork = path === '/photos' ? 'photos' : path === '/reels' ? 'reels' : null;

  if (activeWork) {
    return (
      <div className="portfolio-route">
        <div className="container portfolio-route-back">
          <button className="btn btn--outline" type="button" onClick={() => onNavigate('/')}>← All work</button>
        </div>
        {activeWork === 'reels' ? <Reels /> : <Events />}
      </div>
    );
  }

  return (
    <section className="work-showcase" id="work">
      <div className="container">
        <header className="work-showcase-header">
          <p className="section-eyebrow center">Selected Work</p>
          <h2 className="section-title">Explore the <em>Portfolio</em></h2>
          <p className="section-desc">Choose a collection to see the work.</p>
        </header>

        <div className="work-choice-grid" aria-label="Portfolio categories">
          {choices.map((choice) => (
            <button
              className={`work-choice work-choice--${choice.id}`}
              key={choice.id}
              type="button"
              onClick={() => onNavigate(choice.id === 'reels' ? '/reels' : '/photos')}
            >
              <span className="work-choice-art" aria-hidden="true">
                {choice.id === 'events' ? (
                  <svg className="work-choice-icon" viewBox="0 0 96 96" fill="none">
                    <path d="M17 31h62a7 7 0 0 1 7 7v39a7 7 0 0 1-7 7H17a7 7 0 0 1-7-7V38a7 7 0 0 1 7-7Z" />
                    <path d="M31 31 38 15h21l7 16M10 47h76" />
                    <circle cx="48" cy="61" r="14" />
                    <circle cx="73" cy="40" r="3" />
                  </svg>
                ) : (
                  <svg className="work-choice-icon" viewBox="0 0 96 96" fill="none">
                    <rect x="13" y="16" width="70" height="64" rx="9" />
                    <path d="m13 32 70-1M25 17l12 14m9-14 12 14m9-14 12 14" />
                    <path d="m42 43 20 12-20 12V43Z" />
                  </svg>
                )}
                <span className="work-choice-orbit work-choice-orbit--one" />
                <span className="work-choice-orbit work-choice-orbit--two" />
              </span>
              <span className="work-choice-shade" />
              <span className="work-choice-number">{choice.number}</span>
              <span className="work-choice-copy">
                <span className="work-choice-title">{choice.title}</span>
                <span className="work-choice-description">{choice.description}</span>
              </span>
              <span className="work-choice-arrow" aria-hidden="true">↗</span>
            </button>
          ))}
        </div>
      </div>

    </section>
  );
}
