import Section from "./Section.jsx";
import Heading from "./Heading.jsx";
import { ourlocation1, ourlocation2, ourlocation3 } from "../assets";

const OurLocation = () => {
  const images = [ourlocation3, ourlocation1, ourlocation2];

  return (
    <Section id="Our Location">
      <div className="container relative z-2">
        <Heading
          className="md:max-w-md lg:max-w-2xl text-color-1 text-center"
          title="Our Location"
        />
        <div className="text-center mb-10">
          <p className="body-2 text-n-2">
            Welcome to Deep Production's state-of-the-art facilities. Our main
            studio is equipped with the latest technology to bring your creative
            visions to life. Situated in a prime location, (Amman, Hussein
            Al-Othman Street, BN:3) our studio offers convenient access and a
            professional environment for all your media production needs.
            Explore our location through these images to get a glimpse of where
            the magic happens.
          </p>
        </div>
        <div className="relative overflow-hidden flex flex-col gap-8">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative w-full h-[70vh] sm:h-[80vh] md:h-[90vh] lg:h-[80vh] xl:h-[70vh] border-4 border-color-1 rounded-lg"
            >
              <div
                className="absolute inset-0 w-full h-full opacity-30"
                style={{
                  backgroundImage: `url(${image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              />
              <img
                src={image}
                alt={`Our Location Image ${index + 1}`}
                className="relative w-full h-full object-cover"
              />
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default OurLocation;
