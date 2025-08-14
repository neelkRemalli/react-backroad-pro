

const Hero = () => {
  return (
    <section className=" lg:bg-[url(./images/main.jpeg)] bg-no-repeat bg-cover bg-center" id='home'>
        <div className=" w-full min-h-screen bg-cyan-700 lg:bg-transparent  lg:bg-gradient-to-r lg:from-cyan-600/50 lg:to-cyan-600/50">
        <div className=" min-h-screen flex items-center justify-center flex-col ">
            <h1 className=" text-3xl sm:text-5xl lg:text-7xl font-bold text-white uppercase">continue exploring</h1>
            <p className=" lg:text-xl md:max-w-2xl max-w-xl text-center font-thin text-white my-4 px-4 ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vitae explicabo
                 debitis est autem dicta Cumque vitae tempore voluptatum maxime 
            </p>
            <button className="bg-cyan-900 py-3 inline-block px-12 rounded-md text-white ring-1 ring-cyan-700 uppercase mt-3 md:mt-8 hover:bg-cyan-800">Explore Tours</button>
        </div>
        
        </div>
 
    </section>
  )
}

export default Hero



