import React, { useState } from 'react';
import Doctor from '../Doctor/Doctor';

const Doctors = ({ data }) => {
    const [showAll, setShowAll] = useState(false);

    const visibleDoctors = showAll ? data : data.slice(0, 6);
    console.log(data);
    return (
        <div className='w-11/12 mx-auto py-10'>
            <div className='text-center mb-8'>
                <h1 className='text-3xl font-extrabold mb-4'>Our Best Doctors</h1>
                <p className='max-w-4xl mx-auto text-[#0F0F0F60]'>Our platform connects you with verified, experienced doctors across various specialties all at your convenience. Whether it's a routine checkup or urgent consultation, book appointments in minutes and receive quality care you trust.</p>
            </div>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 '>
                {
                    visibleDoctors.map((doc) => <Doctor key={doc.id} doc={doc}></Doctor>)
                }
            </div>
            {
                data.length > 6 && !showAll && (
                    <div className='flex items-center justify-center mt-6'>
                        <button
                            onClick={() => setShowAll(true)}
                            className='btn btn-primary rounded-full text-[15px] font-semibold'
                        >
                            View All Doctors
                        </button>
                    </div>
                )
            }
        </div>
    );
};

export default Doctors;