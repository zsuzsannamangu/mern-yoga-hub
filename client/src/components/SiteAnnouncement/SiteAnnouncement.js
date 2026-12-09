import React, { useState, useEffect } from 'react';
import './SiteAnnouncement.scss';

const WORKSHOP_SIGNUP_URL =
  'https://www.yogarefugepdx.com/workshops-and-events?mobile=false&options%5Bids%5D=1589&options%5Bsite_id%5D=140907&version=0';

function SiteAnnouncement() {
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (!showDetails) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setShowDetails(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showDetails]);

  return (
    <>
      <div className="workshop-announcement newyear-announcement">
        <div className="announcement-content">
          <span className="announcement-text">
            ✨ <strong>Reflect &amp; Release: New Year&apos;s Day Yoga &amp; Intention-Setting Workshop</strong>{' '}
            — Fri, Jan 1, 2027, 11:00 AM–1:00 PM at Yoga Refuge NW ($25–50 sliding scale).
          </span>
          <div className="announcement-actions">
            <button
              type="button"
              className="announcement-link announcement-details-btn"
              onClick={() => setShowDetails(true)}
            >
              More info
            </button>
            <a
              href={WORKSHOP_SIGNUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="announcement-link"
            >
              Sign up
            </a>
          </div>
        </div>
      </div>

      {showDetails && (
        <div
          className="announcement-modal-backdrop"
          onClick={() => setShowDetails(false)}
          role="presentation"
        >
          <div
            className="announcement-modal"
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="workshop-announcement-modal-title"
          >
            <div className="announcement-modal-header">
              <h3 id="workshop-announcement-modal-title">
                Reflect &amp; Release: New Year&apos;s Day Yoga &amp; Intention-Setting Workshop
              </h3>
              <button
                type="button"
                className="announcement-modal-close"
                onClick={() => setShowDetails(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="announcement-modal-meta">
              <p><strong>Date:</strong> Friday, Jan 1, 2027</p>
              <p><strong>Time:</strong> 11:00 AM – 1:00 PM</p>
              <p><strong>Location:</strong> Yoga Refuge Northwest</p>
              <p><strong>Cost:</strong> Offered on a sliding scale: $25–50</p>
            </div>

            <div className="announcement-modal-body">
              <p>
                This workshop will focus on three principles of yoga: self-study (<em>Svadhyaya</em>),
                dedicated effort (<em>Tapas</em>), and surrender (<em>Ishvara Pranidhana</em>).
                Through guided journaling, participants will reflect on the past year, recognize
                habits and patterns, and identify what they want to cultivate in the future/in the
                new year.
              </p>
              <p>
                A Hatha yoga practice will help participants explore self-awareness, commitment,
                and the balance between effort and letting go. We&apos;ll use breathwork and
                meditation to support reflection and intention setting.
              </p>
              <p>
                Participants will create a personal intention for the new year, identify steps to
                support it, and explore how to stay committed without becoming attached to specific
                outcomes.
              </p>
              <p>
                The workshop will include breathwork, meditation, Hatha yoga, and journaling.
              </p>
              <p className="announcement-modal-note">
                Please note: our cancellation policy is 24 hours or more in advance to receive
                studio credit.
              </p>
            </div>

            <div className="announcement-modal-footer">
              <a
                href={WORKSHOP_SIGNUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="announcement-modal-cta"
              >
                Sign up at Yoga Refuge
              </a>
              <button
                type="button"
                className="announcement-modal-secondary"
                onClick={() => setShowDetails(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default SiteAnnouncement;
