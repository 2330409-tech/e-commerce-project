import { useEffect, useState } from "react";
import { getProducts } from "../services/productService";

// ✅ IMPORT IMAGES
import laptop from "../images/laptop.jpg";
import phone from "../images/phone.jpg";
import headphones from "../images/headphone.jpg";
import keyboard from "../images/keyboard.jpg";
import mouse from "../images/mouse.jpg";
import monitor from "../images/monitor.jpg";
import tablet from "../images/tablet.jpg";
import charger from "../images/charger.jpg";
import camera from "../images/camera.jpg";
import printer from "../images/printer.jpg";
import ram from "../images/ram.jpg";
import router from "../images/router.jpg";
import speaker from "../images/speaker.jpg";
import ssd from "../images/ssd.jpg";
import webcam from "../images/webcam.jpg";
import coolingpad from "../images/coolingpad.jpg";
import harddisk from "../images/harddisk.jpg";
import laptopbag from "../images/laptopbag.jpg";

// ✅ IMAGE MAP
const imageMap = {
  Laptop: laptop,
  Phone: phone,
  Headphones: headphones,
  Keyboard: keyboard,
  Mouse: mouse,
  Monitor: monitor,
  Tablet: tablet,
  Charger: charger,
  Camera: camera,
  Printer: printer,
  RAM: ram,
  Router: router,
  Speaker: speaker,
  SSD: ssd,
  Webcam: webcam,
  "Cooling Pad": coolingpad,
  "Hard Disk": harddisk,
  "Laptop Bag": laptopbag
};

function ProductList({ addToCart, search }) {
  const [products, setProducts] = useState([]);

  // ✅ FETCH PRODUCTS
  useEffect(() => {
    getProducts()
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  // ✅ SEARCH FILTER
  const filtered = search
    ? products.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    : products;

  return (
    <div className="container mt-4">
      <h2>Products</h2>

      <div className="row">
        {filtered.map(p => (
          <div className="col-md-3 mb-4" key={p.id}>
            <div className="card shadow text-center p-3 h-100">

              {/* ✅ IMAGE */}
              <img
                src={imageMap[p.name] || laptop}
                alt={p.name}
                className="img-fluid mb-2"
                style={{ height: "150px", objectFit: "contain" }}
              />

              <h5>{p.name}</h5>
                {/* ⭐ Rating */}
                <p style={{ color: "gold" }}>⭐⭐⭐⭐☆</p>
              <h6 className="text-success">₹{p.price}</h6>
              <p>Stock: {p.quantity}</p>

              <button
                className="btn btn-warning"
                onClick={() => addToCart(p)}
              >
                Add to Cart
              </button>

            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center">No products found</p>
      )}
    </div>
  );
}

export default ProductList;