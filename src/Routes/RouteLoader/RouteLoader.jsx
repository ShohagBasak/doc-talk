import React from 'react';
import { ScaleLoader } from 'react-spinners';

const RouteLoader = () => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/60">
            <ScaleLoader color="#176AE5" height={35} />
        </div>
    );
};

export default RouteLoader;