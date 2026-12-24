import { useEffect, useRef } from "react";
import "./agenda-modal.css";

export default function AgendaModal({ agenda, index, onClose }) {
  const ref = useRef(null);
  const isOpen = Boolean(agenda);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) dialog.showModal();

      // Lock the page behind the popup so it can't scroll.
      const html = document.documentElement;
      const body = document.body;
      const prevHtml = html.style.overflow;
      const prevBody = body.style.overflow;
      html.style.overflow = "hidden";
      body.style.overflow = "hidden";

      return () => {
        html.style.overflow = prevHtml;
        body.style.overflow = prevBody;
      };
    }

    if (dialog.open) dialog.close();
  }, [isOpen]);

  // Only the cross and the close button may close this popup: ignore Escape.
  const handleCancel = (e) => e.preventDefault();

  return (
    <dialog
      ref={ref}
      className={`agenda-modal agenda-${index ?? 0}`}
      onCancel={handleCancel}
      aria-labelledby="agenda-modal-title"
    >
      {agenda && (
        <div className="agenda-modal-inner">
          {/* Pinned cross: stays visible while the content scrolls */}
          <button
            type="button"
            className="agenda-modal-x"
            onClick={onClose}
            aria-label="Close agenda"
          >
            ×
          </button>

          {/* Everything in here scrolls, including the photo */}
          <div className="agenda-modal-scroll">
            <header className="agenda-modal-header">
              <img
                src={`/images/agendas/agenda-${index}-800.webp`}
                srcSet={`/images/agendas/agenda-${index}-800.webp 800w, /images/agendas/agenda-${index}-1600.webp 1600w`}
                sizes="(min-width: 701px) 600px, 100vw"
                width="1600"
                height="840"
                alt=""
              />
              <span>AGENDA / {agenda.num}</span>
            </header>

            <div className="agenda-modal-body">
              <h3 id="agenda-modal-title">{agenda.title}</h3>
              <p className="agenda-modal-tagline">{agenda.tagline}</p>
              {agenda.details.map((p) => (
                <p key={p}>{p}</p>
              ))}

              {/* Shown only after the full agenda has been read */}
              <div className="agenda-modal-footer">
                {/* Placeholder: no download yet. Study guides will be added later. */}
                <button type="button" className="agenda-guide">
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 5v14M6 13l6 6 6-6" />
                  </svg>
                  Download study guide
                </button>
                <button type="button" className="agenda-close" onClick={onClose}>
                  Close agenda
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}