import { Search } from "lucide-react";
import { services } from "../../data/services";

const serviceAliases = {
  teacher: "Education",
  cleaner: "Cleaning",
  photographer: "Photography",
  plumber: "Plumbing",
};

function ServiceSuggestions({ query, onSelect }) {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return null;
  }

  const matches = services
    .flatMap((service) => [
      { ...service, suggestionTitle: service.title },
      ...(serviceAliases[service.id]
        ? [{ ...service, suggestionTitle: serviceAliases[service.id] }]
        : []),
    ])
    .filter((service) => service.suggestionTitle.toLowerCase().startsWith(normalizedQuery))
    .slice(0, 8);

  if (matches.length === 0) {
    return null;
  }

  return (
    <div
      className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-gray-200 bg-white p-2 shadow-[0_14px_30px_rgba(23,32,51,0.14)]"
      role="listbox"
      aria-label="Matching services"
    >
      <p className="px-3 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.12em] text-gray-400">
        Suggested services
      </p>
      {matches.map((service) => (
        <button
          key={`${service.id}-${service.suggestionTitle}`}
          type="button"
          role="option"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onSelect(service.suggestionTitle)}
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition hover:bg-blue-50"
        >
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-blue-50 text-blue-600">
            <Search size={15} strokeWidth={2.5} />
          </span>
          <span className="text-sm font-bold text-gray-800">{service.suggestionTitle}</span>
        </button>
      ))}
    </div>
  );
}

export default ServiceSuggestions;
