//list of contents of text that will be using throughout our appplication 
import {
  loading, 
  edit, 
  graphic_design, 
  motion, 
  studio, 
  dev, 
  camera, 
  design1, 
  motion1, 
  drone1, 
  video_production, 
  editing, 
  socialmedia, 
  web, 
  studio_photo, 
  social_media, 
  plusSquare,
  video,
  video_sqaure,
} from "../assets";
  
  export const navigation = [
    {
      id: "0",
      title: "About Us",
      url: "#About Us",
    },
    {
      id: "1",
      title: "Services",
      url: "#Services",
    },
    {
      id: "2",
      title: "Our Location",
      url: "#Our Location",
    },
    {
      id: "3",
      title: "Contact Us",
      url: "#Contact Us",
    },
  ];
  
  export const heroIcons = [camera, video, video_sqaure, plusSquare];
  
  export const benefits = [
    {
      id: "0",
      title: "Video Production",
      text: "Photography is the language of the current era, and we at Deep emulate the era in the strongest language.",
      backgroundUrl: "./src/assets/benefits/card-4.svg",
      iconUrl: video,
      imageUrl: video_production,
      light: true,
    },
    {
      id: "1",
      title: "Drone Shooting",
      text: "Unleash your creativity and capture breathtaking views from above with our comprehensive guide to drone shooting.",
      backgroundUrl: "./src/assets/benefits/card-4.svg",
      iconUrl: loading,
      imageUrl: drone1,
      light: true,
    },
    {
      id: "2",
      title: "Studio",
      text: "Unlock the secrets of studio photography with our essential guide. From lighting and composition to creative setups, 'Deep Studio' equips you with the skills to transform any indoor space into a professional photoshoot environment.",
      backgroundUrl: "./src/assets/benefits/card-4.svg",
      iconUrl: studio,
      imageUrl: studio_photo,
    },
    {
      id: "3",
      title: "Editing",
      text: "Elevate your images with 'Editing Mastery.' Discover essential techniques to enhance colors, refine details, and create stunning effects. Ideal for photographers of all levels.",
      backgroundUrl: "./src/assets/benefits/card-4.svg",
      iconUrl: edit,
      imageUrl: editing,
      light: true,
    },
    {
      id: "4",
      title: "Graphic Designs",
      text: "Elevate your brand with our expert graphic design services. From logos to marketing materials, we create visually stunning designs that captivate and communicate your message effectively. Transform your vision into reality with our customized solutions.",
      backgroundUrl: "./src/assets/benefits/card-4.svg",
      iconUrl: graphic_design,
      imageUrl: design1,      
      light: true,
    },
    {
      id: "5",
      title: "Social Media",
      text: "Boost your online presence with our social media graphic design services. We create eye-catching visuals tailored for all platforms, helping you engage your audience and enhance your brand. Stand out with our custom, high-quality designs.",
      backgroundUrl: "./src/assets/benefits/card-4.svg",
      iconUrl: social_media,
      imageUrl: socialmedia,
    },
    {
      id: "6",
      title: "Web and App Development",
      text: "Transform your digital presence with our expert web and app development services. We create user-friendly, high-performance websites and mobile apps tailored to your needs. Enhance your online experience with our custom, innovative solutions.",
      backgroundUrl: "./src/assets/benefits/card-4.svg",
      iconUrl: dev,
      imageUrl: web,      
      light: true,
    },
    {
      id: "7",
      title: "Motion Graphic",
      text: "Bring your brand to life with our motion graphic design services. We create dynamic, engaging animations and videos that capture attention and communicate your message effectively. Enhance your visual storytelling with our high-quality, custom motion graphics.",
      backgroundUrl: "./src/assets/benefits/card-4.svg",
      iconUrl: motion,
      imageUrl: motion1,
      light:true,
    },
  ];
  