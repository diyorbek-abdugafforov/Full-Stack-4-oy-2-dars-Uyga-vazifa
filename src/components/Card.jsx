function Card({img, title, reviews, desc, tag1, tag2, servingSize, totalServings, affordability, price}) {
  return (
    <div className="card">
      <div className="card-img">
        <img src={img} alt={title} />
      </div>

      <div className="card-body">
        <h3 className="card-title">{title}</h3>

        <div className="card-rating">
          <div className="stars">

            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
            <span>★</span>
          </div>

          <span className="reviews">({reviews})</span>
        </div>

        <p className="card-desc">{desc}</p>

        <div className="card-tags">
          <span>{tag1}</span>
          <span>{tag2}</span>
        </div>

        <div className="card-bottom">
          <div className="card-info">
            
            <div className="info-row">
              <span>Serving Size</span>
              <span className="info-val">{servingSize}</span>
            </div>
            <div className="info-row">
              <span>Total Servings</span>

              <span className="info-val">{totalServings}</span>
            </div>
            <div className="info-row">
              <span>Affordability</span>
              <span className="info-val">{affordability}</span>
              
            </div>
          </div>


          <button className="card-btn">Buy now - ${price}</button>
        </div>

      </div>
    </div>
  )
}

export default Card
