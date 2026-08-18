import "./mockTestAndEvents.css";
import MockTestCard from "../mockTestCard/MockTestCard";
import { MOCKTESTCARD, MOCKTESTCARDDATA } from "../../globals";

function MockTestAndEvents() {
  return (
    <div className="mockTestAndEventsWrapper">
      <div className="title font-inter font-semibold text-2xl capitalize ml-3 m-10 mb-5">
        # events
      </div>
      <div className="cards flex">
        <MockTestCard
          label={{
            date: MOCKTESTCARD["date"].label,
            time: MOCKTESTCARD["time"].label,
            venue: MOCKTESTCARD["venue"].label,
          }}
          icon={{
            date: MOCKTESTCARD["date"].icon,
            time: MOCKTESTCARD["time"].icon,
            venue: MOCKTESTCARD["venue"].icon,
          }}
          value={{
            date: MOCKTESTCARDDATA["mdcat"].date,
            time: MOCKTESTCARDDATA["mdcat"].time,
            venue: MOCKTESTCARDDATA["mdcat"].venue,
          }}
          title={MOCKTESTCARDDATA["mdcat"].title}
        />
        <MockTestCard
          label={{
            date: MOCKTESTCARD["date"].label,
            time: MOCKTESTCARD["time"].label,
            venue: MOCKTESTCARD["venue"].label,
          }}
          icon={{
            date: MOCKTESTCARD["date"].icon,
            time: MOCKTESTCARD["time"].icon,
            venue: MOCKTESTCARD["venue"].icon,
          }}
          value={{
            date: MOCKTESTCARDDATA["mdcat"].date,
            time: MOCKTESTCARDDATA["mdcat"].time,
            venue: MOCKTESTCARDDATA["mdcat"].venue,
          }}
          title={MOCKTESTCARDDATA["mdcat"].title}
        />
        <MockTestCard
          label={{
            date: MOCKTESTCARD["date"].label,
            time: MOCKTESTCARD["time"].label,
            venue: MOCKTESTCARD["venue"].label,
          }}
          icon={{
            date: MOCKTESTCARD["date"].icon,
            time: MOCKTESTCARD["time"].icon,
            venue: MOCKTESTCARD["venue"].icon,
          }}
          value={{
            date: MOCKTESTCARDDATA["mdcat"].date,
            time: MOCKTESTCARDDATA["mdcat"].time,
            venue: MOCKTESTCARDDATA["mdcat"].venue,
          }}
          title={MOCKTESTCARDDATA["mdcat"].title}
        />
      </div>
    </div>
  );
}

export default MockTestAndEvents;
