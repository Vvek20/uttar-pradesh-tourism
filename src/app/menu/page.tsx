import Link from "next/link";

const destinationMenu = [
  {
    city: "Agra",
    type: "Heritage",
    places: "Taj Mahal, Agra Fort, Itmad-ud-Daulah"
  },
  {
    city: "Varanasi",
    type: "Hindu, Ghats",
    places: "Kashi Vishwanath, Dashashwamedh, Assi Ghat"
  },
  {
    city: "Ayodhya",
    type: "Hindu",
    places: "Ram Janmabhoomi, Hanuman Garhi, Ram ki Paidi"
  },
  {
    city: "Mathura",
    type: "Hindu",
    places: "Krishna Janmabhoomi, Vishram Ghat"
  },
  {
    city: "Vrindavan",
    type: "Hindu",
    places: "Banke Bihari, ISKCON, Prem Mandir"
  },
  {
    city: "Lucknow",
    type: "Heritage, Food",
    places: "Bara Imambara, Chhota Imambara, Rumi Darwaza"
  },
  {
    city: "Prayagraj",
    type: "Hindu, Ghats",
    places: "Sangam, Anand Bhavan"
  },
  {
    city: "Sarnath",
    type: "Buddhist",
    places: "Dhamek Stupa, ruins, temples"
  },
  {
    city: "Kushinagar",
    type: "Buddhist",
    places: "Mahaparinirvan Temple, Ramabhar Stupa"
  },
  {
    city: "Jhansi",
    type: "Heritage",
    places: "Jhansi Fort, Rani Mahal"
  },
  {
    city: "Hastinapur",
    type: "Jain, Wildlife",
    places: "Jambudweep, sanctuary"
  }
];

export default function MenuPage() {
  return (
    <main className="menu-page">
      <header className="menu-header">
        <Link href="/" className="brand-pill">
          <span className="brand-title">Explore</span>
          <span className="brand-sub">Uttar Pradesh</span>
        </Link>
        <Link href="/" className="menu-close" aria-label="Close menu">
          <span />
          <span />
        </Link>
      </header>

      <section className="menu-body container">
        <div className="menu-watermark">UTTAR PRADESH</div>
        <div className="menu-table-wrap">
          <div className="menu-table-head">
            <span>City/Area</span>
            <span>Main Type</span>
            <span>Key Places (short)</span>
          </div>
          <nav className="menu-list" aria-label="Destination menu">
            {destinationMenu.map((item) => (
              <Link href="/" className="menu-row" key={item.city}>
                <span className="menu-city">{item.city}</span>
                <span className="menu-type">{item.type}</span>
                <span className="menu-places">{item.places}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="menu-vertical">Uttar Pradesh</div>
      </section>
    </main>
  );
}
