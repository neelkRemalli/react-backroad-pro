import { tours } from '../data';
import Title from './Title';
const Tours = () => {
  return (
    <section className='max-w-7xl mx-auto' id='tours'>
      <Title title='Feature' subtitle='Tours' />
      <div className='grid px-8 sm:px-4 mx-auto sm:grid-cols-2 lg:grid-cols-3 lg:max-w-7xl gap-6'>
        {tours.map((item) => (
          <div className='bg-cyan-50  hover:scale-105 hover:shadow-lg transition-all duration-500'>
            <div className='relative h-15 overflow-hidden rounded-lg '>
              <img
                src={item.image}
                alt=''
                className='w-full h-full object-cover'
              />
              <span className='absolute right-0 bottom-0 px-2 py-2 bg-cyan-400/90 text-sm font-medium rounded-tl-xl'>{item.date}</span>
            </div>
            <div className='p-5'>
              <h3 className='pt-4 text-gray-700 font-semibold text-lg'>{item.title}</h3>
              <div className='text-sm font-medium text-gray-500'>
                <p className='text-gray-500 text-sm py-2'>{item.info}</p>
               <div className='flex items-center justify-between mt-6 text-gray-700'>
                 <p className='flex gap-x-1 items-center'>
                  <i className='fas fa-map text-cyan-400'></i>
                  {item.location}
                </p>
                <span>from ${item.com}</span>
                <span>{item.duration} days</span>
               </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Tours;
