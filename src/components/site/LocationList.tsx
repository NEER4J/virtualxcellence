import { officesFor } from "@/content/company";
import { officePhotos } from "@/content/media";
import { content, getLocale } from "@/i18n/server";
import { fill } from "@/i18n/text";
import Photo from "./Photo";

const mapHref = (address: string[]) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.join(", "))}`;

const LocationList = () => {
  const { offices, ui } = content(), comma = getLocale() === "ar" ? "، " : ", ";
  return (
    <ul className="vx-places">
      {officesFor(getLocale()).map((l, i) => {
        const t = offices[l.id];
        return (
          <li key={l.id}>
            <Photo src={officePhotos[l.id].src} focus={officePhotos[l.id].focus} sizes={i ? "(max-width: 575px) 90vw, 420px" : "1400px"} />
            <div>
            <p>{t.role}</p>
            <h3>{t.city}{comma}{t.country}</h3>
            {l.entity && <p className="entity"><bdi>{l.entity}</bdi></p>}
            {t.address.map((a) => <p key={a}><bdi>{a}</bdi></p>)}
            <div className="links">
              <a className="vx-link" href={mapHref([l.postal.street, `${l.postal.locality} ${l.postal.code || ""}`.trim()])} target="_blank" rel="noopener noreferrer" aria-label={fill(ui.mapOf, { place: t.city })}>{ui.viewMap}</a>
              {l.phone && <a className="vx-link" href={l.phone.href} dir="ltr">{l.phone.label}</a>}
            </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
};

export default LocationList;
