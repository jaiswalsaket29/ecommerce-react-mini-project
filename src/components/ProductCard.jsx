import { Link } from "react-router-dom";

function ProductCard({ product }){

    return(
    <>
        <div className="product-card" key={product.id}>
            <img src={product.image} className="product-card-image" alt="" />
            <div className="product-card-content">
                <h3 className="product-card-name">{product.name}</h3>
                <div className="product-card-price">${product.price}</div>
                <div className="product-card-actions">
                    <Link className="btn btn-secondary">View Details</Link>
                    <Link className="btn btn-secondary">Add to Cart</Link>
                </div>
            </div>
        </div>
    </>
    )
}

export default ProductCard;