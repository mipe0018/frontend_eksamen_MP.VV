import EventInfoItem from "./EventInfoItem.jsx";

export default function EventInformation({ event }) {

  const eventDate = new Date(event.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Copenhagen",
  });


  const eventTime = new Date(event.date).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Copenhagen",
  });


  const doorsOpen = new Date(event.doorsOpen).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Copenhagen",
  });

  return (
    <section
      aria-label="Event information"
      className="border-b border-white/20 pb-10"
    >
      <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
        <EventInfoItem label="Date">
          <time dateTime={event.date}>
            {eventDate}
          </time>
        </EventInfoItem>

        <EventInfoItem label="Time">
          <time dateTime={event.date}>
            {eventTime}
          </time>
        </EventInfoItem>

        <EventInfoItem label="Doors Open">
          <time dateTime={event.doorsOpen}>
            {doorsOpen}
          </time>
        </EventInfoItem>

        <EventInfoItem label="Location">
          {event.location}
        </EventInfoItem>
      </dl>
    </section>
  );
}