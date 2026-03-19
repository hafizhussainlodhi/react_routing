function Card({title, images, description, price,  click, isAddSToCard,disabled}) { 



  return (
    
    <div className="product-card">
      <div className="image-container">
        <img src={images} alt={title} />
        <button
          className="quick-add"
          data-title={title}
          data-image={images}
          data-price={price}
          onClick={click}
          disabled={disabled}          
        >
          
          {isAddSToCard ? "Added To Card" : "Quick Add ++"}
        </button>
      </div>
      <div className="product-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <span className="price">${price}</span>
      </div>
    </div>
  );
}

export default Card;
