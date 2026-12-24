import { gcc, locations } from "@/content/company";

const mapHref = (address: string[]) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(", "))}`;

const LocationList = () => {
  const all = gcc.office ? locations.concat(gcc.office) : locations;
  return (
    <ul className="vx-places">
      {all.map((l) => (
        <li key={l.city}>
          <p>{l.role}</p>
          <h3>{l.city}, {l.country}</h3>
          <p className="entity">{l.entity}</p>
          {l.address.map((a) => <p key={a}>{a}</p>)}
          <div className="links">
            <a className="vx-link" href={mapHref(l.address)} target="_blank" rel="noopener noreferrer" aria-label={`Map of ${l.city}`}>View map</a>
            {l.phone && <a className="vx-link" href={l.phone.href}>{l.phone.label}</a>}
          </div>
        </li>
      ))}
    </ul>
  );
};

export default LocationList;
