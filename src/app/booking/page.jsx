import PageHero from "../../components/global/PageHero.jsx";
import BookingContent from "../../components/booking/BookingContent.jsx";

// === BOOKING PAGE ===
export default function BookTable() {
  return (
    <main>

      <PageHero title="Book Table" showLine />

 
      <section className="container-content">
        <BookingContent />
      </section>
    </main>
  );
}