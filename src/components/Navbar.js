
import { socialLinks, pageLinks } from '../data';
import SocialLink from './SocialLink';
import Logo from '../images/logo.svg';
const Navbar = () => {
  
  return (
    <nav className='fixed w-full left-0 top-0 flex items-center justify-between px-6 lg:px-8 h-16  bg-white border-b border-b-cyan-700/10'>
      <div className='flex-1'>
        <img src={Logo} alt='backRoads' className='h-6 sm:h-full' />
      </div>
      <div className='sm:space-x-6 space-x-3 '>
        {pageLinks.map((link) => (
          <a key={link.id} href={link.href} className='text-sm lg:text-lg font-semibold text-gray-500 hover:text-cyan-500 duration-200`'>{link.text}</a>
        ))}
      </div>
      <ul className='hidden lg:flex lg:flex-1 lg:justify-end space-x-6'>
         
        {socialLinks.map((social) => (
        <SocialLink {...social} key={social.id} />
              ))}
      </ul>
    </nav>
  );
};

export default Navbar;
