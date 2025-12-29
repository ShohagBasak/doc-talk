import { CirclePlus } from 'lucide-react';
import React from 'react';
import { Link, useLoaderData, useNavigate, useParams } from 'react-router';
import { OctagonAlert } from 'lucide-react';
import { addToStoreDB, getStoreDoc } from '../../Utility/addToDB';
import { Bounce, ToastContainer, toast } from 'react-toastify';

const DoctorDetails = () => {
    const { id } = useParams();
    const did = parseInt(id);
    const docData = useLoaderData();
    const navigate = useNavigate();
    const singleDoc = docData.find(doc => doc.serialNo === did);
    console.log(singleDoc, did);
    const { image, name, education, speciality, workplace, registrationNumber, availability, fee } = singleDoc

    const handleBook = id => {
        const storedDocs = getStoreDoc();
        const isExist = storedDocs.find(storedId => parseInt(storedId) === parseInt(id));
        if (isExist) {
            toast.error(`You have already booked an appointment for ${name}!`, {
                position: "top-right",
                autoClose: 3000,
                theme: "colored"
            });
            return;
        }
        addToStoreDB(id);
        toast.success(`Appointment scheduled for ${name} successfully`, {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,
        });
        setTimeout(() => {
            navigate(`/booking/${did}`);
        }, 100);
    }

    return (
        <div className='py-10'>
            <div className='text-center bg-base-100 rounded-xl p-5'>
                <h2 className='text-3xl font-extrabold'>Doctor’s Profile Details</h2>
                <p className='text-[#0F0F0F80] max-w-4xl mx-auto text-xl text-center py-5'>
                    Health is not just about what you're eating. It's also about what you're thinking, saying, and doing. A peaceful mind leads to a healthy body.
                </p>
            </div>
            <div className='bg-base-100 rounded-xl p-5 my-10'>
                <div className='grid grid-cols-3 rounded-lg p-5 gap-5'>
                    <div>
                        <img src={image} alt="doc-img" className='rounded-xl' />
                    </div>
                    <div className='col-span-2 flex flex-col justify-between'>
                        <h2 className='text-2xl font-extrabold'>{name}</h2>
                        <div>
                            <h3 className='text-xl'>{education}</h3>
                            <h3 className='text-xl'>{speciality}</h3>
                        </div>
                        <div>
                            <h4>Working at</h4>
                            <p className='text-xl font-medium'>{workplace}</p>
                        </div>
                        <p className='flex items-center gap-2 border-t-2 border-b-2 py-3 border-dashed border-[#0F0F0F33] text-xl'>
                            <CirclePlus color="#000000" size={24} />{registrationNumber}
                        </p>
                        <div className='flex items-center gap-2'>
                            <p className='text-xl font-bold'>Availability:</p>
                            {
                                availability.map(avg => <div key={avg.index} className="badge badge-soft badge-warning">{avg}</div>)
                            }
                        </div>
                        <p className='space-x-3'>
                            <span className='text-xl font-bold'>Consultation Fee:</span>
                            <span className='text-[#176AE5] font-bold text-xl'>{fee}Taka</span> +
                            <span className='text-[#0F0F0F80]'>included Vat.</span>
                        </p>
                    </div>
                </div>
            </div>
            <div className='bg-base-100 rounded-xl p-5 my-10'>
                <h2 className='text-center text-2xl font-bold border-b-2 border-dashed border-[#0F0F0F33] pb-2'>Book an Appointment</h2>
                <div className='flex justify-between items-center pt-5'>
                    <h2 className='text-[18px] font-bold'>Availability</h2>
                    <div className="badge badge-soft badge-success">Doctor Available Today</div>
                </div>
                <div className="divider "></div>
                <div className="badge badge-soft badge-warning mb-6"><OctagonAlert color="#FFA000" size={15} />Due to high patient volume, we are currently accepting appointments for today only. We appreciate your understanding and cooperation.</div>
                <div className='w-11/12 mx-auto'>

                    <button onClick={() => handleBook(id)} className='btn btn-primary rounded-full w-full font-medium text-[17px]'>
                        Book Appointment Now
                    </button>

                </div>

            </div>
        </div>
    );
};

export default DoctorDetails;