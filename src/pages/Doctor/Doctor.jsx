import React from 'react';
import { CirclePlus } from 'lucide-react';
import { Link } from 'react-router';

const Doctor = ({ doc }) => {

    const { image, experience, name, education, registrationNumber, serialNo } = doc

    return (
        <div>
            <div className="card bg-base-100 shadow-sm w-full">
                <figure className="w-[347px] h-[248px] px-10 pt-10 mx-auto">
                    <img
                        src={image}
                        alt="doctor pic"
                        className="rounded-xl w-[347px] h-[250px]" />
                </figure>
                <div className="card-body">
                    <div className='inline-flex gap-3'>
                        <div className="badge badge-soft badge-success">Available</div>
                        <div className="badge badge-soft badge-info">{experience}</div>
                    </div>
                    <h2 className="card-title">{name}</h2>
                    <p className='text-[#0F0F0F90] font-medium'>{education}</p>
                    <p className='flex items-center gap-2 border-t-2 py-3 border-dashed border-[#0F0F0F33] text-[15px]'>
                        <CirclePlus color="#000000" size={24} />{registrationNumber}
                    </p>
                    <Link className="btn btn-primary btn-outline btn-block bg-white! hover:bg-[#176ae5]! active:bg-[#17ae5]! hover:text-white font-bold text-[15px] text-[#176ae5] w-full rounded-full" 
                    to={`/doctorDetails/${serialNo}`}>
                            View Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Doctor;