import React from "react";
import Dtiheader from "../components/Dtiheader";
import { useState } from "react";

export default function Dtipage02() {
    const [title, setTitle] = useState("");
    const [fullname, setFullname] = useState("");
    const [faculty, setFaculty] = useState("");
    const [showwelcome, setShowwelcome] = useState("");


    const handletitleChange = (e) => {
        const newtitle = e.target.value;
        setTitle(newtitle);

        setFullname("");
        setFaculty("");
        setShowwelcome("");

    }


    const handleSubmit = () => {
        if (title === "" || fullname === "" || faculty === "-") {
            alert("กรุณาป้อนข้อมูลให้ครบถ้วน");
            return;
        }
        setShowwelcome(`ยินดีต้อนรับ ${title} ${fullname} สู่คณะ${faculty} ค่ะ`);
    }
  return (
    <div>
      <Dtiheader title="DTI PAGE B" detail="HELLO...^_^" />
      Dtipage02
      <div className="mt-10 text-center text-blue-600 text-2xl font-bold">
        การจัดการ State กับ Form
      </div>
      <div className="mt-10 w-9/12  border-2 border-gray-200 mx-auto shoadow-lg rounded-xl flex flex-col p-8">

      <label>คำนำหน้า</label>
      <div className="flex gap-2  mt-2 mb-5">
         <input onChange={handletitleChange} checked={title === "นาย"}
         type="radio" name="dtiTitle" value="นาย" />นาย
        <input onChange={handletitleChange} checked={title === "นาง"} 
        type="radio" name="dtiTitle" value="นาง" />นาง
        <input onChange={handletitleChange} checked={title === "นางสาว"}
        type="radio" name="dtiTitle" value="นางสาว" />นางสาว
      </div>
      <label>ป้อนชื่อ</label>
        <input  value={fullname} onChange={(e) => setFullname(e.target.value)}
        type="text"  className=" border border-gay-400 p-2 mt-2 mb-5 rounded" />
        <label >คณะ</label>
        <select value={faculty} onChange={(e)=> setFaculty(e.target.value)}
         className="border border-gay-400 p-2 mt-2 mb-5 rounded">
        <option value="">----กรุณาเลือกคณะ----</option>
        <option value="ศิลปศาสตร์และวิทยาศาสตร์">ศิลปศาสตร์และวิทยาศาสตร์</option>
        <option value="บริหารธุรกิจ">บริหารธุรกิจ</option>
        <option value="วิศวกรรมศาสตร์">วิศวกรรมศาสตร์</option>
        <option value="นิติศาสตร์">นิติศาสตร์</option>
        </select>

        <button onClick={handleSubmit}
         className="bg-blue-500 text-white font-bold py-7 px-4  rounded-lg hover:bg-yellow-500" >
            WELCOME!


        </button>
        <h1 className="text-center font-bold text-red-500 mt-10">
            {showwelcome}
        </h1>
      </div>
    </div>
  );
}
