import React from 'react';
import { Link, useLoaderData, useParams } from 'react-router';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LabelList
} from 'recharts';

const BookingDetails = ({ singleDoc, isFromList, handleRemove }) => {
    const { docId } = useParams();
    const allDoctorsData = useLoaderData();

    let doctor = singleDoc;

    
    if (!isFromList && allDoctorsData) {
        const dopa = parseInt(docId);
        doctor = allDoctorsData.find(sDoc => sDoc.serialNo === dopa);
    }

    if (!doctor) return null;

    const { name, education, speciality, designation, fee, serialNo } = doctor;
    const numericFee = parseInt(fee) || 0;

   
    const chartData = [
        { label: '', value: 0 },
        { label: '', value: numericFee * 0.4 },
        { label: name, value: numericFee }, 
        { label: '', value: numericFee * 0.4 },
        { label: '', value: 0 },
    ];

    return (
        <div className={isFromList ? 'mb-2' : 'py-10 container mx-auto px-4'}>
            {!isFromList && (
                <div style={{ width: '100%', height: 400, backgroundColor: '#fff', padding: '20px', borderRadius: '10px', boxShadow: '0 0 10px rgba(0,0,0,0.1)' }}>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={chartData} 
                            margin={{ top: 30, right: 30, left: 0, bottom: 0 }}
                        >
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />

                            <XAxis
                                dataKey="label" 
                                axisLine={true}
                                tickLine={false}
                                interval={0}
                                padding={{ left: 0, right: 0 }}
                            />

                            <YAxis
                                axisLine={true}
                                tickLine={false}
                                domain={[0, numericFee + 200]} 
                                ticks={[0, 250, 500, 750, 1000]}
                            />

                            <Tooltip />

                            <Area
                                type="monotone"
                                dataKey="value"
                                stroke="#0088ff"
                                fill="#0088ff"
                                fillOpacity={1}
                            >
                                <LabelList
                                    dataKey="value"
                                    position="top"
                                    content={({ x, y, value }) => value === numericFee ? (
                                        <text x={x} y={y - 10} fill="#0088ff" textAnchor="middle" fontSize={18} fontWeight="bold">
                                            {value}
                                        </text>
                                    ) : null}
                                />
                            </Area>
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            )}
            <div className='bg-base-100 rounded-xl p-5 shadow-sm border border-base-200 mt-6'>
                <div className='flex justify-between items-center border-b-2 border-base-300 border-dashed py-5'>
                    <div>
                        <h3 className='text-xl font-bold'>{name}</h3>
                        <p className='text-[#0F0F0F80] text-[16px]'>{education}-{speciality}-{designation}</p>
                    </div>
                    <p className="font-semibold">Appointment Fee : {fee} Taka+Vat</p>
                </div>

                <div className='py-4'>
                    <Link to={"/booking"}>
                        <button
                            onClick={() => isFromList ? handleRemove(serialNo) : null}
                            className='btn btn-block btn-error btn-outline rounded-full hover:bg-red-400! hover:text-black'
                        >
                            Cancel Appointment
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BookingDetails;