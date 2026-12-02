// A consistent list of CV-style records (roles, events, students, certificates…).
// Each item: { key, title, period?, subtitle?, details?: string[] }.
export default function RecordList({ items, columns = 1 }) {
  return (
    <ul className={`grid grid-cols-1 ${columns === 2 ? 'md:grid-cols-2' : ''} gap-3`}>
      {items.map((item) => (
        <li
          key={item.key}
          className="rounded-lg p-4 flex flex-col sm:flex-row sm:gap-5"
          style={{ backgroundColor: '#ffffff' }}
        >
          {item.period && (
            <p
              className="text-xs font-semibold mb-1 sm:mb-0 sm:w-36 sm:flex-shrink-0 sm:pt-0.5"
              style={{ fontFamily: 'var(--font-lora)', color: '#1a7266' }}
            >
              {item.period}
            </p>
          )}
          <div className="min-w-0">
            <p
              className="text-sm font-semibold leading-snug"
              style={{ fontFamily: 'var(--font-lora)', color: '#12355B' }}
            >
              {item.title}
            </p>
            {item.subtitle && (
              <p
                className="text-xs mt-1"
                style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}
              >
                {item.subtitle}
              </p>
            )}
            {item.details?.map((detail) => (
              <p
                key={detail}
                className="text-xs leading-relaxed mt-1"
                style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}
              >
                {detail}
              </p>
            ))}
          </div>
        </li>
      ))}
    </ul>
  );
}

// Section heading used above each RecordList.
export function RecordSectionHeading({ children, id }) {
  return (
    <h2
      id={id}
      className="text-xl font-medium mt-12 mb-5"
      style={{ fontFamily: 'var(--font-lora)', color: '#1b2a38' }}
    >
      {children}
    </h2>
  );
}
