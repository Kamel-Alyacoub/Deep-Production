import Section from "./Section.jsx";
import Heading from "./Heading.jsx";
import { aboutus1, aboutus2, aboutus3, aboutus4 } from "../assets";

const AboutUs = () => {
  const images = [aboutus1, aboutus2, aboutus3, aboutus4];

  return (
    <Section id="About Us">
      <div className="container relative z-2 text-center">
        <Heading
          className="md:max-w-md lg:max-w-2xl text-color-1"
          title="Who We Are?"
        />
        <div className="text-center mb-10">
          <p className="body-2 text-n-2">
            Welcome to Deep Production's state-of-the-art facilities. 
            Our main studio is equipped with the latest technology to bring your creative visions to life.
            Situated in a prime location, 
            our studio offers convenient access and a professional environment for all your media production needs.
            Explore our location through these images to get a glimpse of where the magic happens.
          </p>
        </div>
        <div className="relative overflow-hidden flex flex-col gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative w-full h-[70vh] sm:h-[80vh] md:h-[90vh] lg:h-[80vh] xl:h-[70vh] border-4 border-color-1 rounded-lg"
            >
              <img
                src={image}
                alt={`About Us Image ${index + 1}`}
                className="absolute inset-0 w-full h-full object-uk-container-expand"
              />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default AboutUs;
