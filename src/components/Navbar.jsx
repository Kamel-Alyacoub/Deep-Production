import { call, facebook, instagram } from '../assets'; 

const Navbar = () => {
  return (
    <nav className="bg-color-1   py-4 px-6 bottom-0 inset-x-0 flex items-center justify-between z-50 relative">
      <a
        href="tel:+0096207 9901 9131"
        className="text-n-6 flex items-center space-x-2"
      >
        <img
          src={call} // Replace with your phone icon path
          alt="Phone"
          className="w-6 h-6"
        />
        <span className="text-n-6 font-bold">+009627 9901 9131</span> 
      </a>

      <div className='items-center'>
      <p className=" tagline text-n-6 font-bold">
        © 2026. All rights reserved.
      </p>
      </div>

      <div className="flex space-x-4">
        <a
          href="https://www.instagram.com/deepproduction.jo/#" 
          target="_blank"
          rel="noopener noreferrer"
          className="text-n-6"
        >
          <img
            src={instagram}
            alt="Instagram"
            className="w-6 h-6"
          />
        </a>
        <a
          href="https://web.facebook.com/deep.production.jo1" 
          target="_blank"
          rel="noopener noreferrer"
          className="text-n-6"
        >
          <img
            src={facebook}
            alt="Facebook"
            className="w-6 h-6"
          />
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
