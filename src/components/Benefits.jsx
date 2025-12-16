import Section from "./Section.jsx";
import Heading from "./Heading.jsx";
import {benefits} from "../constants";
import {GradientLight} from "./design/Benefits";
import ClipPath from "../assets/svg/ClipPath";

const Benefits = () => { 
    return (
        <Section id="Services">
            <div className="container relative z-2">
                <Heading
                    className="md:max-w-md lg:max-w-2xl text-color-1"
                    title="Shoot Smarter, Not Harder With Deep Production."
                />
                <div className="flex flex-wrap gap-10 mb-10">
                    {benefits.map((item) => (
                        <div className="block relative p-0.5 bg-no-repeat bg-[length:100%_100%] md:max-w-[24rem]"
                             style={{
                                 backgroundImage: `url(${item.backgroundUrl})`
                             }}
                            key={item.id}>
                            <div className="relative z-2 flex flex-col min-h-[22rem] p-[2.4rem] pointer-events-none">
                                <div className="flex flex-row relative justify-between">
                                <h5 className="h5 mb-5 ">{item.title}</h5>
                                <img src={item.iconUrl} width={48} height={48} alt={item.title}/>
                                </div>
                                <p className="body-2 mb-6 text-white">{item.text}</p>
                            </div>
                            {item.light && <GradientLight/>}
                            <div className="absolute inset-0.5 bg-n-8" style={{clipPath: "url(#benefits)"}}>
                                <div className="absolute inset-0 opacity-0 transition-opacity hover:opacity-60">
                                    {item.imageUrl && (
                                    <img src={item.imageUrl}
                                    width={380}
                                    height={362}
                                    alt={item.title}
                                    className="w-full h-full object-cover-uk-container-expand"/>
                                    )}
                                </div>
                            </div>
                            <ClipPath/>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};

export default Benefits;