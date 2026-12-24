import { gcc, locations } from "@/content/company";

const LocationList = () => {
  const all = gcc.office ? locations.concat(gcc.office) : locations;
  return (
    <ul className="vx vx-places">
      {all.map((l) => (
        <li key={l.city}>
          <p>{l.role}</p>
          <h3>{l.city}, {l.country}</h3>
          <p className="entity">{l.entity}</p>
          {l.address.map((a) => <p key={a}>{a}</p>)}
          {l.phone && <p><a className="vx-link" href={l.phone.href}>{l.phone.label}</a></p>}
        </li>
      ))}
    </ul>
  );
};

export default LocationList;
