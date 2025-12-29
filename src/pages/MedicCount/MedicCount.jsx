import React from 'react';
import doc1 from '../../assets/success-doctor.png';
import doc2 from '../../assets/success-review.png';
import doc3 from '../../assets/success-patients.png';
import doc4 from '../../assets/success-staffs.png';
import CountUp from 'react-countup';

const MedicCount = () => {
    return (
        <div>
            <div className='text-center space-y-4'>
                <h2 className='text-4xl font-extrabold'>We Provide Best Medical Services</h2>
                <p className='text-[#0F0F0F60] max-w-4xl mx-auto'>
                    Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
                </p>
            </div>

            <div className='grid md:grid-cols-2 lg:grid-cols-4 gap-10 py-10'>
                <CounterCard img={doc1} end={199} title="Total Doctors" />
                <CounterCard img={doc2} end={467} title="Total Reviews" />
                <CounterCard img={doc3} end={1900} title="Patients" />
                <CounterCard img={doc4} end={300} title="Total Stuffs" />
            </div>
        </div>
    );
};

const CounterCard = ({ img, end, title }) => (
    <div className='bg-base-100 p-8 space-y-5 rounded-xl shadow-xl'>
        <img src={img} alt="" className='w-10' />
        <h1 className='text-4xl font-bold'>
            <CountUp start={0} end={end} duration={2} />+
        </h1>
        <p className='text-[#0F0F0F99] text-[18px] font-bold'>{title}</p>
    </div>
);

export default MedicCount;
