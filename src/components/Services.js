import { services } from '../data';
import Title from './Title';

const Services = () => {
  return (
    <section className='bg-cyan-50 pb-12 lg:pb-24 ' id='services'>
      <Title title='Our' subtitle='Services' />
      <div className='lg:flex  px-4 gap-4 max-w-7xl mx-auto'>
        {services.map((item) => (
          <div className='p-5 max-w-lg mx-auto rounded-lg shadow-lg bg-white my-10  lg:my-0'>
            <div className='  '>
              <i className={`${item.icon} text-cyan-700`}></i>
            </div>

            <div className='mt-2 '>
              <h3 className='text-gray-700 text-lg font-semibold '>
                {item.title}
              </h3>
              <p className='text-gray-500 text-sm mt-1'>{item.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
