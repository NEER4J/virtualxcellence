import type { Mock, AppSpec, WindowSpec } from "./types";
import InView from "@/components/landing/InView";
import { Cell, Face, Icon, Spark } from "./kit";
import { MockBody } from "./Mocks";

/** A complete working screen: navigation, search, key figures, the main view and a side panel. Sample data, decorative. */
const AppWindow = ({ app, spec, main }: { app: AppSpec; spec: WindowSpec; main: Mock }) => (
  <InView className="mk mk-win" hidden>
    <div className="mk-side">
      <p className="mk-brand"><i><Icon n={app.icon} /></i><b>{app.app}</b></p>
      <ul>{app.nav.map(([ic, label, n], i) => <li key={label} className={i === spec.on ? "is-on" : undefined}><Icon n={ic} /><span>{label}</span>{n && <em>{n}</em>}</li>)}</ul>
      <p className="mk-me"><Face name={app.user.split("|")[0]} /><Cell x={app.user} /></p>
    </div>
    <div className="mk-main">
      <div className="mk-top"><span><Icon n="search" />Search<kbd>⌘K</kbd></span><Icon n="bell" /><Icon n="settings" /><Face name={app.user.split("|")[0]} /></div>
      <div className="mk-title"><span className="mk-two"><b>{spec.title}</b><small>{spec.sub}</small></span><i className="mk-btn"><Icon n="filter" />Filter</i><i className="mk-btn is-ink">{spec.act}</i></div>
      <ul className="mk-kpi">{spec.kpi.map(([a, b, c, s]) => <li key={a}><small>{a}</small><p><b>{b}</b>{c && <Cell x={c} />}</p>{s && <Spark v={s.split(",").map(Number)} />}</li>)}</ul>
      <div className="mk-grid"><MockBody v={main} /><MockBody v={spec.side} /></div>
    </div>
  </InView>
);

export default AppWindow;
