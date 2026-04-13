const Cards = ({ image, title, description }) => {
    return(
        <div className="samurai">
            <div className="samurai-media">
                <img src={image} alt={title} />
            </div>
            <div className="samurai-content">
                <h3>{title}</h3>
                <p>
                    {description}
                </p>
            </div>
        </div>

    );
}

export default Cards;
