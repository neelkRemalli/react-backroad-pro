import Title from "./Title"
import aboutImg from '../images/about.jpeg'


const About = () => {
  return (
    <section className="px-6" id="about">
      
         <Title  title='About' subtitle='Us'/>
        <div  className="grid lg:grid-cols-2 lg:gap-12 lg:max-w-6xl max-w-2xl mx-auto ">
            <div className="overflow-hidden rounded-md shadow-md ring-2 ring-cyan-500 ring-offset-2">
                <img  src={aboutImg} alt="about us" className="w-full h-full object-cover"/>
            </div>
            <div>
               <h3 className="text-xl/10 mt-8 font-semibold text-gray-700">Explore The Difference</h3>
               <p className="text-gray-500 text-sm pt-3 lg:mt-0 text-justify">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Aspernatur quisquam harum
                 nam cumque temporibus explicabo dolorum sapiente odio unde dolor?Lorem ipsum, dolor sit
                 amet consectetur adipisicing elit. Aspernatur quisquam harum nam cumque temporibus explicabo
                  dolorum sapiente odio unde dolor?</p>
                  <button className=" mt-10 bg-cyan-900 text-white text-sm font-semibold px-12 py-3 rounded-md w-full  lg:w-auto hover:bg-cyan-800">Learn More</button>
            </div>
     
       </div>

    </section>
  )
}

export default About