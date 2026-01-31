
export default function WatchlistContainer({ name, children }) {
    return (
      <section className="container">
        <div className="containerHeader">
          <h2 className="sectionTitle">{name}</h2>
         
        </div>
  
        <div className="cardBody">{children}</div>
      </section>
    );
  }
  