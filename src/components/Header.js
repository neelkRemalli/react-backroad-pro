import { socialLinks } from "../data"
import SocialLink from "./SocialLink"

const Header = () => {
  return (
 <section id="header">
    <div className="flex flex-col items-center justify-center bg-gray-800 p-32 mt-16">
          <ul className='flex space-x-6'>
                {socialLinks.map((social) => (
               <SocialLink {...social} id={social.id} />
                ))}
              </ul>
              <p className="text-gray-300 py-5 text-center text-sm">
                   copyright &copy; Backroads travel tours company <span>{new Date().getFullYear()}</span> all right reserved
              </p>
    </div>
 </section>
  )
}

export default Header