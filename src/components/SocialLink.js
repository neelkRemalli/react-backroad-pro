

const SocialLink = ({href,icon}) => {
  return (
    <div>
       
        <li>
              <a href={href}>
            <i  className={`${icon} text-gray-500 hover:text-cyan-500 duration-200 fa-lg`} />
          </a>
        </li>
  
    </div>
  )
}

export default SocialLink