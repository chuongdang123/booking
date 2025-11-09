import React from 'react'
import { roomsDummyData } from '../assets/assets'
import HotelCard from './HotelCard'
import Title from "./Title";
import { useNavigate } from "react-router-dom";
const FeaturedDestination = () => {
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center px-6 md:px-16 lg:px-18 bg-slate-50 py-20">
       <Title
        title="Điểm đến nổi bật"
        subTitle="Khám phá bộ sưu tập những khách sạn được chúng tôi tuyển chọn kỹ lưỡng trên khắp thế giới, mang đến sự sang trọng đẳng cấp và những trải nghiệm khó quên."
      />
  
      <div className="flex flex-wrap items-center justify-center gap-6 mt-20">
        {roomsDummyData.slice(0, 4).map((room, index) => (
          <HotelCard key={room._id} room={room} index={index} />
        ))}
      </div>
       <button
        onClick={() => {
          navigate("/rooms");
        }}
        className="my-16 px-4 py-2 text-sm font-medium border border-gray-300 rounded-2xl bg-white hover:bg-gray-200 transition-all cursor-pointer"
      >
        Xem tất cả điểm đến
      </button>
    </div>
  )
}

export default FeaturedDestination
