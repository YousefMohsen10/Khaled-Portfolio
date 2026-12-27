import { useEffect, useRef } from 'react';

export default function Loader() {
  const loaderRef = useRef(null);
  const fillRef   = useRef(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';

    // Fill the progress line, then fade into the home page at two seconds.
    const t1 = setTimeout(() => {
      if (fillRef.current) fillRef.current.style.width = '100%';
    }, 100);

    const t2 = setTimeout(() => {
      if (loaderRef.current) loaderRef.current.classList.add('hidden');
    }, 1400);
    const t3 = setTimeout(() => {
      document.body.style.overflow = '';
    }, 2000);

    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, []);

  return (
    <div className="page-loader" ref={loaderRef}>
      <div className="loader-inner">
        <span className="loader-name">Khaled Mohsen</span>
        <div className="loader-bar">
          <div className="loader-fill" ref={fillRef} />
        </div>
      </div>
    </div>
  );
}
