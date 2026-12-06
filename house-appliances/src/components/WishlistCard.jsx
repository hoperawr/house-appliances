import "./WishlistCard.css";

export function WishlistCard({ item, onRemove, onTogglePurchased }) {
  const {
    item_id,
    item_name,
    item_price,
    image_url,
    purchase_link,
    selected_by,
    notes,
    isAdmin,
  } = item;

  return (
    <div className={`wishlist-card ${selected_by ? "purchased" : ""}`}>
      {image_url && (
        <img src={image_url} alt={item_name} className="wishlist-card-image" />
      )}

      <div className="wishlist-card-body">
        <div className="wishlist-card-header">
          <h3 className="wishlist-card-item_name">{item_name}</h3>
          {item_price !== undefined && (
            <span className="wishlist-card-price">
              ${Number(item_price).toFixed(2)}
            </span>
          )}
        </div>

        {notes && <p className="wishlist-card-notes">{notes}</p>}

        <div className="wishlist-card-actions">
          {purchase_link && (
            <a
              href={purchase_link}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link"
            >
              View Item
            </a>
          )}

          {onTogglePurchased && (
            <button type="button" onClick={() => onTogglePurchased(item_id)}>
              {selected_by ? "Undo" : "Mark Purchased"}
            </button>
          )}

          {onRemove && isAdmin && (
            <button
              type="button"
              className="btn-remove"
              onClick={() => onRemove(item_id)}
            >
              Remove
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
