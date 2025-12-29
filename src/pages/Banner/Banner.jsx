import React from 'react';
import Banner1 from '../../assets/banner-img-1.png';
import Banner2 from '../../assets/banner-2.jpg';

const Banner = () => {
    return (
        <div>
            <div className="hero bg-gradient-to-b from-transparent to-base-100 min-h-screen rounded-3xl my-6 border-2 border-base-100 py-20">
                <div className="hero-content text-center">
                    <div className="max-w-11/12">
                        <h1 className="text-5xl font-extrabold">Dependable Care, Backed by Trusted Professionals.</h1>
                        <p className="py-6">
                            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.
                        </p>
                        <div className='grid grid-cols-1 lg:grid-cols-2 gap-6'>
                            <img className='rounded-2xl w-full h-full' src={Banner1} alt="banner-img 1" />
                            <img className='rounded-2xl w-full h-full' src={Banner2} alt="banner-img 2" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;