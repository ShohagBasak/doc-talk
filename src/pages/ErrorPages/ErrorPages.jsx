import React from 'react';
import four from '../../assets/404 error.jpg'

const ErrorPages = () => {
    return (
        <div className='flex flex-col items-center justify-center min-h-screen bg-base-200 text-center p-6'>
            <img className='max-w-xs sm:max-w-md md:max-w-lg rounded-xl shadow-lg mb-8' src={four} alt="" />
            <h1 className='text-4xl font-bold text-error'>404 - Page Not Found</h1>
            <p className='text-lg text-base-content mt-4 mb-6'>Oops! The page you’re looking for doesn’t exist.</p>
            <a href="/">
                <button className='btn btn-primary '>Go Back Home</button>
            </a>
        </div>
    );
};

export default ErrorPages;