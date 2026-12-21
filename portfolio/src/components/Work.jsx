import Card from "./Card";

function Work() {

    return (
        <div className="container" id="work">
            <h2 className="mt-5 text-center pb-5">My Work</h2>
            <div className="d-flex justify-content-between">
                <Card img="https://img.freepik.com/premium-photo/ecommerce-web-banner-design_1281315-2870.jpg" title="Ecommerce Website" description="Some quick example text to build on the card title and make up the bulk of the card’s content." link="https://github.com/princevasoya2246/JavaScript/tree/main/e-commerce" />
                <Card img="https://i.pinimg.com/originals/ff/db/7b/ffdb7b995f441fac41ffbc853fd7327b.jpg" title="BMW Website" description="Some quick example text to build on the card title and make up the bulk of the card’s content." link="https://github.com/princevasoya2246/React-Js/tree/main/project3" />
                <Card img="https://up.yimg.com/ib/th/id/OIP.s0GjHKI229is8iBVUbvmPwHaFj?pid=Api&rs=1&c=1&qlt=95&w=134&h=100" title="Movie Website" description="Some quick example text to build on the card title and make up the bulk of the card’s content." link="https://github.com/princevasoya2246/JavaScript/tree/main/Movie" />
            </div>
        </div>
    )
}

export default Work;