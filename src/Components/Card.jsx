import "./Card.css";
import Button from "./Button";

function Card({
  image,
  title,
  description,
  buttonText,
  rating,
  price,
  category,
}) {
  return (
    <div className="card">
      <img src={image} alt={title} />

      <h2>{title}</h2>

      <p>{description}</p>

      {rating && <p><strong>⭐ Rating:</strong> {rating}</p>}

      {price && <p><strong>💲 Price:</strong> {price}</p>}

      {category && <p><strong>📚 Category:</strong> {category}</p>}

      <Button text={buttonText} />
    </div>
  );
}

export default Card;