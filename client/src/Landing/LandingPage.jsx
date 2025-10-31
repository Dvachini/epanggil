import { FaMapMarkedAlt, FaWaze } from 'react-icons/fa';
import back from '../assets/back.svg';
import word1 from '../assets/word1.svg';
import word2 from '../assets/word2.svg';

export default function LandingPage() {
  return (
    <>
      <img
        src={back}
        alt='Background'
        className='absolute inset-0 w-full h-screen object-cover z-10'
      />
      <div className='flex justify-center items-center w-full min-h-screen bg-[#e9edf4] overflow-y-auto'>
        <div className='py-8 px-4 mx-auto max-w-xl lg:py-16 lg:px-6'>
          <div className='mx-auto max-w-screen-sm text-center relative z-20'>
            <p className='mb-4 text-xl tracking-tight font-bold text-gray-900/90 md:text-4xl'>
              Jemputan Ke
            </p>
            <img
              src={word1}
              alt='Wedding Invitation'
              className='mx-auto mb-4 w-96 h-full md:w-96 md:h-full'
            />
            <img
              src={word2}
              alt='Wedding Invitation'
              className='mx-auto mb-4 w-96 h-full md:w-96 md:h-full'
            />
            <p className='mb-4 text-lg tracking-tight font-bold text-gray-900/80'>
              Ahad | 9 November 2025
            </p>
            <p className='mb-4 text-sm font-light text-gray-900/60'>
              Kg Malaysia Tambahan, Sungai Besi
            </p>
            <div className='mb-4 text-sm font-light text-gray-900/60'>
              11.00 pagi - 4.00 petang
            </div>
            <div className='flex justify-center flex-row'>
              <a
                href='https://goo.gl/maps/XYZ123abc456'
                className='inline-flex items-center text-white bg-[#2663ec] hover:bg-[#2663ec]/90 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:focus:ring-primary-900 my-4'
              >
                <FaMapMarkedAlt className='mr-2' />
                Maps
              </a>
              <a
                href='https://waze.com/ul?ll=3.0736,101.7123&navigate=yes'
                className='inline-flex items-center ml-4 text-white bg-[#2bacef] hover:bg-[#2bacef]/90 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:focus:ring-primary-900 my-4'
              >
                <FaWaze className='mr-2' />
                Waze
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
