import React, { useEffect, useState } from "react";
import notifi from "../img/notification.svg";
import { Input, Spin } from "antd";
import { SearchOutlined } from "@ant-design/icons";
import err from "../img/err.png";
import music from "../img/music.svg";
import icon from "../img/icon.svg";

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://692609d226e7e41498f9294e.mockapi.io/props")
      .then((res) => res.json())
      .then((data) => {
        setTeachers(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="p-6 pr-20 w-full">
      {/* Header */}
      <div className="flex items-center justify-end gap-8 w-full">
        <img src={notifi} alt="" />
        <button className="pl-2 pr-2 rounded-[7px] hover:bg-[#ffbb00] hover:text-white">
          Log out
        </button>
      </div>

      {/* Title */}
      <div className="flex w-full justify-between items-center pt-5 pb-5">
        <h1 className="text-[20px]">Teachers</h1>
        <button className="p-2 pl-3 pr-3 bg-[#509CDB] text-white rounded-[7px]">
          Add Teachers
        </button>
      </div>

      {/* Search */}
      <div className="w-full pb-5">
        <Input
          placeholder="Search for a teacher by name or email"
          size="large"
          className="h-[2.5rem] !text-[#8A8A8A] border-0 !bg-[#FCFAFA]"
          prefix={<SearchOutlined />}
        />
      </div>

      {/* CONTENT */}
      <div className="w-full bg-[#FCFAFA] rounded-[7px] p-4 min-h-[300px]">
        {loading ? (
          // 🔄 LOADING
          <div className="flex justify-center items-center h-[200px]">
            <Spin size="large" />
          </div>
        ) : teachers.length === 0 ? (
          // ❌ NO DATA
          <div className="flex flex-col items-center gap-2">
            <img src={err} alt="" />
            <h1 className="text-2xl text-[#4F4F4F]">
              No Teachers at this time
            </h1>
            <p className="text-[#4F4F4F] text-[14px]">
              Teachers will appear here after they enroll in your school.
            </p>
          </div>
        ) : (
          // ✅ DATA BOR
          <div className="grid grid-cols-3 gap-4">
            {teachers.map((teacher) => (
              <div
                key={teacher.id}
                className="bg-white p-4 rounded-lg shadow"
              >
                <h2 className="font-semibold">{teacher.name}</h2>
                <p className="text-sm text-gray-500">{teacher.email}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Support */}
      <div className="w-50 p-4 pl-6 pr-6 bg-[#152259] flex items-center justify-between text-white rounded-full absolute right-30 bottom-55 shadow">
        <div className="flex items-center gap-3">
          <img src={music} alt="" />
          Support
        </div>
        <img src={icon} alt="" />
      </div>
    </div>
  );
};

export default Teachers;
