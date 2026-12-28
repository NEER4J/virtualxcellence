import { officesFor } from "@/content/company";
import { content, getLocale } from "@/i18n/server";
import { fill } from "@/i18n/text";

const mapHref = (address: string[]) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(", "))}`;

const LocationList = () => {
  const { offices, ui } = content(), comma = getLocale() === "ar" ? "، " : ", ";
  return (
    <ul className="vx-places">
      {officesFor(getLocale()).map((l) => {
        const t = offices[l.id];
        return (
          <li key={l.id}>
            <p>{t.role}</p>
            <h3>{t.city}{comma}{t.country}</h3>
            {l.entity && <p className="entity"><bdi>{l.entity}</bdi></p>}
            {t.address.map((a) => <p key={a}><bdi>{a}</bdi></p>)}
            <div className="links">
              <a className="vx-link" href={mapHref([l.postal.street, `${l.postal.locality} ${l.postal.code || ""}`.trim()])} target="_blank" rel="noopener noreferrer" aria-label={fill(ui.mapOf, { place: t.city })}>{ui.viewMap}</a>
              {l.phone && <a className="vx-link" href={l.phone.href} dir="ltr">{l.phone.label}</a>}
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default LocationList;
