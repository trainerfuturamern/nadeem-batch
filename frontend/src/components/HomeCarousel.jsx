import { Carousel, Image } from "react-bootstrap";
import slide01 from "../assets/slides/01.avif";
import slide02 from "../assets/slides/02.jpg";

const HomeCarousel = () => {
    return (
        <Carousel>
            <Carousel.Item>
                <Image src={slide01} className="w-100" alt="Slide 01" />
                <Carousel.Caption>
                    <h3>First slide label</h3>
                    <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
                </Carousel.Caption>
            </Carousel.Item>
            <Carousel.Item>
                <Image src={slide02} className="w-100" alt="Slide 02" />
                <Carousel.Caption>
                    <h3>Second slide label</h3>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                </Carousel.Caption>
            </Carousel.Item>
          
        </Carousel>
    )
}

export default HomeCarousel;