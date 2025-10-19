import React from 'react';
import Container from './Container';

const CountBox = ({data}) => {

    const pendingData=data.filter(element=>element.status=="Pending")
    const submittedData=data.filter(element=>element.status=="Submitted")
    const reviewedData=data.filter(element=>element.status=="Reviewed")
    return (
        <div>
             <Container>
       <section className="grid grid-cols-1 gap-3 sm:grid-cols-3 px-2 py-10">
        <div
            className="h-[150px] lg:h-[250px] border-2 bg-gradient-to-br from-[#54CF68] to-[#00827A] shadow-lg text-center text-white rounded-lg p-4 lg:p-12">
            <p className="font-bold text-2xl">Pending</p>
            <h1 className="mt-2 text-4xl font-bold">{pendingData.length}</h1>
        </div>
        <div
            className="h-[150px] lg:h-[250px] border-2 bg-gradient-to-br from-[#54CF68] to-[#00827A] shadow-lg text-center text-white rounded-lg p-4 lg:p-12">
            <p className="font-bold text-2xl">Submitted</p>
            <h1 className="mt-2 text-4xl font-bold">{submittedData.length}</h1>
        </div>
        <div
            className="h-[150px] lg:h-[250px] border-2 bg-gradient-to-br from-[#632EE3] to-[#9F62F2] shadow-lg text-center text-white rounded-lg p-4 lg:p-12">
            <p className="font-bold text-2xl">Reviewed</p>
            <h1 className="mt-2 text-4xl font-bold">{reviewedData.length}</h1>
        </div>
    </section>
        </Container>
        </div>
    );
};

export default CountBox;