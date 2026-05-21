"use client";

const baseEvent = {
  id: 47,
  name: "AtomX Office",
  locationCity: "Mumbai",
  venue: "AtomX Office",
  country: "India",
  controller: "BMS",
  masterKey: "740588501800",
  wallet: true,
  useNfc: true,
  cardFee: 50,
  minTopup: 600,
  currency: "INR",
  startAt: "2016-06-16T00:00:00.000Z",
  endAt: "2016-06-16T00:00:00.000Z",
};

const eventCards = [
  {
    ...baseEvent,
    id: 47,
    name: "Sunburn Arena Mumbai",
    venue: "Mahalaxmi Racecourse",
    status: "Past",
    image:
      "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&w=900&q=80",
  },
  {
    ...baseEvent,
    id: 48,
    name: "Lollapalooza India",
    venue: "Mahalaxmi Racecourse",
    status: "Present",
    image:
      "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80",
  },
  {
    ...baseEvent,
    id: 49,
    name: "NH7 Weekender Pune",
    locationCity: "Pune",
    venue: "Mahalaxmi Lawns",
    status: "Upcomming",
    image:
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&w=900&q=80",
  },
  {
    ...baseEvent,
    id: 50,
    name: "Zomaland Mumbai",
    venue: "Jio World Garden",
    status: "Past",
    image:
      "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=900&q=80",
  },
  {
    ...baseEvent,
    id: 51,
    name: "EDM Night Goa",
    locationCity: "Goa",
    venue: "Baga Beach Arena",
    status: "Present",
    image:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80",
  },
  {
    ...baseEvent,
    id: 52,
    name: "Bollywood Music Project",
    venue: "MMRDA Grounds",
    status: "Past",
    image:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80",
  },
];

function ActionIcon({ type }) {
  const common = {
    "aria-hidden": "true",
    fill: "none",
    height: "17",
    viewBox: "0 0 24 24",
    width: "17",
    stroke: "currentColor",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    strokeWidth: "2",
  };

  if (type === "download") {
    return (
      <svg {...common}>
        <path d="M6 2h9l5 5v15H6z" />
        <path d="M14 2v6h6" />
        <path d="M9 13h6" />
        <path d="M9 17h4" />
      </svg>
    );
  }

  if (type === "analytics") {
    return (
      <svg {...common}>
        <path d="M4 19V5" />
        <path d="M4 19h16" />
        <path d="M8 16v-5" />
        <path d="M12 16V8" />
        <path d="M16 16v-9" />
      </svg>
    );
  }

  if (type === "devices") {
    return (
      <svg {...common}>
        <rect x="6" y="3" width="12" height="18" rx="2" />
        <path d="M10 7h4" />
        <path d="M12 17h.01" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M10 14 14 10" />
      <path d="M11 10h3v3" />
    </svg>
  );
}

function formatEventDate(event) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(event.startAt));
}

function formatEventRange(event) {
  const startDate = formatEventDate(event);
  const endDate = formatEventDate({ ...event, startAt: event.endAt });

  return startDate === endDate ? startDate : `${startDate} - ${endDate}`;
}

export default function EventCards({ activeStatus = "All", query = "" }) {
  const normalizedQuery = query.trim().toLowerCase();
  const visibleEvents = eventCards.filter((event) => {
    const matchesStatus = activeStatus === "All" || event.status === activeStatus;
    const searchableText = `${event.id} ${event.name}`.toLowerCase();

    return matchesStatus && searchableText.includes(normalizedQuery);
  });

  return (
    <section className="event-card-grid" aria-label="Events">
      {visibleEvents.length === 0 && (
        <div className="empty-state">
          <strong>No events found</strong>
          <span>Try another event ID or event name.</span>
        </div>
      )}

      {visibleEvents.map((event) => (
        <article className="event-card" key={event.id}>
          <div
            className="card-image"
            style={{ backgroundImage: `url(${event.image})` }}
            aria-label={`${event.name} event image`}
            role="img"
          >
            <span>{event.status}</span>
          </div>

          <div className="card-body">
            <h2>{event.name}</h2>

            <dl className="event-facts">
              <div>
                <dt>City</dt>
                <dd>{event.locationCity}</dd>
              </div>
              <div>
                <dt>Venue</dt>
                <dd>{event.venue}</dd>
              </div>
              <div>
                <dt>Country</dt>
                <dd>{event.country}</dd>
              </div>
              <div>
                <dt>Date</dt>
                <dd>{formatEventRange(event)}</dd>
              </div>
            </dl>
          </div>

          <div className="card-actions" aria-label={`${event.name} actions`}>
            <a href={`/events/${event.id}`} aria-label="Open Event" title="Open Event">
              <ActionIcon type="open" />
            </a>
            <a href={`/events/${event.id}/report`} aria-label="Download Report" title="Download Report">
              <ActionIcon type="download" />
            </a>
            <a href={`/events/${event.id}/analytics`} aria-label="Analytics" title="Analytics">
              <ActionIcon type="analytics" />
            </a>
            <a href={`/events/${event.id}/devices`} aria-label="Devices" title="Devices">
              <ActionIcon type="devices" />
            </a>
          </div>
        </article>
      ))}

      <style jsx>{`
        .event-card-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));
          gap: 12px;
          margin-top: 16px;
        }

        .empty-state {
          grid-column: 1 / -1;
          border: 1px solid rgba(28, 28, 28, 0.09);
          border-radius: 8px;
          background: #ffffff;
          color: rgba(28, 28, 28, 0.62);
          display: grid;
          gap: 4px;
          padding: 22px;
        }

        .empty-state strong {
          color: #1c1c1c;
          font-size: 15px;
        }

        .empty-state span {
          font-size: 13px;
        }

        .event-card {
          border: 1px solid rgba(28, 28, 28, 0.09);
          border-radius: 8px;
          background: #ffffff;
          box-shadow: 0 14px 28px rgba(28, 28, 28, 0.08);
          padding: 9px;
          display: flex;
          flex-direction: column;
          min-height: 276px;
        }

        .card-image {
          min-height: 104px;
          border-radius: 8px;
          background-color: #1c1c1c;
          background-position: center;
          background-size: cover;
          overflow: hidden;
          position: relative;
        }

        .card-image::after {
          content: "";
          position: absolute;
          inset: 0;
          background: linear-gradient(180deg, rgba(28, 28, 28, 0.1), rgba(28, 28, 28, 0.22));
        }

        .card-image span {
          position: absolute;
          top: 10px;
          left: 10px;
          z-index: 1;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.94);
          color: #1c1c1c;
          font-size: 11px;
          font-weight: 600;
          padding: 6px 9px;
        }

        .card-body {
          padding: 10px 1px 9px;
        }

        h2 {
          margin: 0 0 9px;
          color: #1c1c1c;
          font-size: 16px;
          line-height: 1.25;
          letter-spacing: 0;
        }

        .event-facts {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 7px 10px;
          margin: 0;
        }

        .event-facts div {
          min-width: 0;
        }

        dt {
          color: rgba(28, 28, 28, 0.48);
          font-size: 10px;
          font-weight: 600;
          margin: 0 0 2px;
        }

        dd {
          color: rgba(28, 28, 28, 0.82);
          font-size: 12px;
          font-weight: 600;
          margin: 0;
        }

        .card-actions {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 7px;
          margin-top: auto;
        }

        .card-actions a {
          min-height: 32px;
          border: 1px solid transparent;
          border-radius: 7px;
          background:
            linear-gradient(#ffffff, #ffffff) padding-box,
            linear-gradient(135deg, rgba(224, 68, 32, 0.78), rgba(52, 28, 214, 0.78)) border-box;
          color: #1c1c1c;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: color 160ms ease, background 160ms ease, box-shadow 160ms ease;
        }

        .card-actions a:hover {
          background: linear-gradient(135deg, #e04420 0%, #341cd6 100%);
          box-shadow: 0 8px 18px rgba(52, 28, 214, 0.16);
          color: #ffffff;
        }

        @media (max-width: 640px) {
          .event-card-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 14px;
            margin-top: 16px;
          }
        }
      `}</style>
    </section>
  );
}
