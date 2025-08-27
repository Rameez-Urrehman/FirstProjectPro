import img1 from '../img/download (1).jpg';

export default function Card() {
    return (
        <div className="container" style={{ display: "flex", marginTop: "70px"}}>

            <div className="card" style={{ width: "18rem", margin: "5px" }}>
                <img src={img1} className="card-img-top" alt="placeholder" />
                <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
            </div>

            <div className="card" style={{ width: "18rem", margin: "5px" }}>
                <img src={img1} className="card-img-top" alt="placeholder" />
                <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
            </div>

            <div className="card" style={{ width: "18rem", margin: "5px" }}>
                <img src={img1} className="card-img-top" alt="placeholder" />
                <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
            </div>

            <div className="card" style={{ width: "18rem", margin: "5px" }}>
                <img src={img1} className="card-img-top" alt="placeholder" />
                <div className="card-body">
                    <h5 className="card-title">Card title</h5>
                    <p className="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
                    <a href="#" className="btn btn-primary">Go somewhere</a>
                </div>
            </div>
        </div>
    );
}


