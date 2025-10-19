import { use } from 'react';
import { useState } from 'react';
import Toggles_Btn from './Toggles_Btn';
import CountBox from './CountBox';
import Container from './Container';
import Card from './Card';

const IssuesManagement = ({ fetchPromise }) => {
    const [toggleStatus, setToggleStatus] = useState("All");
    const initialData = use(fetchPromise);
    const[data,setData]=useState(initialData)


    const filterData = toggleStatus == "All" ? data : data.filter((element)=>element.status==toggleStatus)
    
    return (
        <div>
            <CountBox data={data}/>

            <Toggles_Btn toggleStatus={toggleStatus} setToggleStatus={setToggleStatus} />

           <Container>
        {filterData.length == 0 ? (
          <h2 className="font-bold text-[35px] text-center mb-9 text-purple-500 text-shadow-2xs">
            No Data
          </h2>
        ) : (
          <div className="grid grid-cols-3 gap-[12px] mb-6">
            {filterData.map((issue, ind) => {
              // console.log(issue);
              return (
                <Card key={ind} issue={issue} data={data} setData={setData} />
              );
            })}
          </div>
        )}
      </Container>
        </div>
    );
};

export default IssuesManagement;