import React from 'react';
import howItWorksImg from '../assets/South-Asia_PVOUT.png';

function HowItWorks() {
    return (
        <div
            style={{
                height: '100vh',        // exactly the viewport height
                overflow: 'hidden',     // hide anything that “sticks out”
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <img
                src={howItWorksImg}
                alt="How it works"
                style={{
                    height: '100%',       // fill container height
                    width: 'auto',        // auto-scale width to keep aspect ratio
                    objectFit: 'contain', // ensures the whole image is visible
                }}
            />
        </div>
    );
}

export default HowItWorks;
