// ...existing code...
import React from "react";
import Dtiheader from "../components/Dtiheader";
import { useState, useEffect } from "react";


export default function Dtipage01() {
    // สร้างตัวแปร state
    const [money, setMoney] = useState('');
    const [people, setPeople] = useState('');
    const [moneyShare, setMoneyShare] = useState('0.00');


    const calMONEYShare = () => {
        const moneyInput = parseFloat(money);
        const peopleInput = parseInt(people, 10);

        if (!isFinite(moneyInput) || !isFinite(peopleInput) || peopleInput <= 0) {
            setMoneyShare('0.00');
            return;
        }

        const result = moneyInput / peopleInput;
        setMoneyShare(result.toLocaleString("th-TH", {
            style: "currency",
            currency: "THB",
            maximumFractionDigits: 2,
            
        }));
    }

    // ...changed code...
    useEffect(() => {
        calMONEYShare();
    }, [money, people])
    // ...changed code...


    const handleInputPeople = (e) => {
        setPeople(e.target.value);
    }
    const handlecalMoneyShareClick = () => {
        if(money =='' || people ==''){
            alert('กรุณาป้อนข้อมูลให้ครบ');
            return;
        }
        if(Number(people) === 0){
            alert('กรุณาป้อนคนมากกว่า 0');
            return;
        }
        calMONEYShare();
    }
        
  return (
    <div>
      <Dtiheader title="DTI PAGE A" detail="HELLO...^^" />
      Dtipage01
      <div className="mt-10 text-center text-blue-600 text-2xl font-bold">
        Money Share V1.0
      </div>
      <div className="mt-10 w-8/12 border-2 border-gray-200 mx-auto shoadow-lg rounded-xl flex flex-col p-8">
        <label>ป้อนเงิน (บาท)</label>
        <input value={money} placeholder="0.00"
            onChange={(e) => setMoney(e.target.value)}
          type="number" 
          className="border-2 border-gray-300 rounded-lg mb-5 p-2 m-2 "
        />
        <label>ป้อนคน (คน)</label>
        <input value={people} placeholder="0"
            onChange={(e) => setPeople(e.target.value)}
          type="number"
          className="border-2 border-gray-300 rounded-lg p-2 mt-2 "
        />

        <button onClick={handlecalMoneyShareClick}
        className="bg-blue-500 text-white p-2 m-2 rounded-lg hover:bg-blue-700">
          คำนวณ
        </button>
        <div className="text-center mt-5">
            หารกันคนละ
            <span className="mx-5 text-2xl text-red-600 font-bold">
                {moneyShare}
            </span>
            บาท

        </div>
      </div>
    </div>
  );
}
// ...existing code...