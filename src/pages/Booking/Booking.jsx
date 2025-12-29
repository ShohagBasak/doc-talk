import React, { useEffect, useState } from 'react';
import { Link, useLoaderData } from 'react-router';
import { getStoreDoc, removeFromStoreDB } from '../../Utility/addToDB';
import BookingDetails from '../BookingDetails/BookingDetails';
import { Bounce, ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { LabelList } from 'recharts';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { Cell } from 'recharts';

const getPath = (x, y, width, height) => `
  M ${x}, ${y + height}
  C ${x + width * 0.15}, ${y + height}
    ${x + width * 0.35}, ${y + height * 0.4}
    ${x + width / 2}, ${y}
  C ${x + width * 0.65}, ${y + height * 0.4}
    ${x + width * 0.85}, ${y + height}
    ${x + width}, ${y + height}
  Z
`;


const TriangleBar = ({ fill, x, y, width, height }) => {
    if (x == null || y == null || width == null || height == null) return null;
    return <path d={getPath(x, y, width, height)} fill={fill} />;
};


const Booking = () => {
    const [docList, setDocList] = useState([]);
    const data = useLoaderData();
    useEffect(() => {
        const storedDocData = getStoreDoc();
        const ConvertedStoreDoc = storedDocData.map(id => parseInt(id));
        const myDocList = data.filter(doc => ConvertedStoreDoc.includes(doc.serialNo));
        setDocList(myDocList);
    }, [data]);

    const chartData = docList.map(doc => ({
        name: doc.name,
        appointments: doc.fee
    }));


    const colors = [
        '#3b82f6',
        '#f59e0b',
        '#06b6d4',
        '#22c55e',
        '#eab308',
        '#fb7185'
    ];
    const handleRemove = (id) => {
        removeFromStoreDB(id);
        const remainingDocs = docList.filter(doc => doc.serialNo !== id);
        setDocList(remainingDocs);
        toast.error('Appointment Canceled', {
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

    };

    return (
        <div className="container mx-auto p-5">
            {docList.length === 0 ? (
                <div className='text-center py-5 mb-10 space-y-5'>
                    <h1 className='text-4xl font-extrabold my-10'>You Have not Booked any appointment yet</h1>
                    <p className='text-[#0f0f0f80] text-[17px]'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.</p>
                    <Link className='btn btn-primary text-lg font-medium' to={'/'}>Book an Appointment</Link>
                </div>
            ) : (
                <div>
                    <div className="w-full h-[320px] bg-white rounded-xl shadow p-5 mb-10">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <XAxis dataKey="name" />
                                <YAxis allowDecimals={false} />
                                <Tooltip />

                                <Bar
                                    dataKey="appointments"
                                    shape={TriangleBar}
                                    barSize={80}
                                >
                                    <LabelList
                                        dataKey="appointments"
                                        position="top"
                                        fill="#111"
                                        fontSize={14}
                                        fontWeight="bold"
                                    />
                                    {chartData.map((_, index) => (
                                        <Cell
                                            key={index}
                                            fill={colors[index % colors.length]}
                                        />
                                    ))}
                                </Bar>

                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className='text-center'>
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={chartData}>
                                <XAxis dataKey="name" />
                                <YAxis domain={[0, 'dataMax + 200']} allowDecimals={false} />
                                <Tooltip />
                                <Bar dataKey="appointments" fill="#2563eb" />
                            </BarChart>
                        </ResponsiveContainer>
                        <h2 className='text-3xl font-extrabold'>My Today Appointments</h2>
                        <p className='text-[#0F0F0F80] max-w-4xl mx-auto text-[16px] py-5'>
                            Our platform connects you with verified, experienced doctors across various specialties — all at your convenience.
                        </p>
                    </div>
                    <div className="grid gap-5">
                        {
                            docList.map(b => (
                                <BookingDetails
                                    key={b.serialNo}
                                    singleDoc={b}
                                    isFromList={true}
                                    handleRemove={handleRemove}
                                />
                            ))
                        }
                    </div>
                </div>
            )}
        </div>
    );
};

export default Booking;