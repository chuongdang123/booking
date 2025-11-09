import React, { useState } from "react";
import Title from "../../components/Title";
import { assets, dashboardDummyData } from "../../assets/assets";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(dashboardDummyData);

  return (
    <div>
      <Title
        align="left"
        font="outfit"
        title="Dashboard"
        subTitle="Giám sát danh sách phòng trọ, theo dõi các đặt phòng và phân tích doanh thu – tất cả trong cùng một nơi. Luôn cập nhật thông tin theo thời gian thực để đảm bảo hoạt động diễn ra suôn sẻ"
      />

      <div className="flex gap-4 py-8">
        {/* --- Total Bookings --- */}
        <div className="bg-primary/3 border border-primary/10 rounded flex p-4 pr-8">
          <img
            src={assets.totalBookingIcon}
            alt=""
            className="max-sm:hidden h-10"
          />
          <div className="flex flex-col sm:ml-4 font-medium">
            <p className="text-blue-500 text-lg">Tổng số đặt phòng</p>
            <p className="text-neutral-400 text-base">
              {dashboardData.totalBookings}
            </p>
          </div>
        </div>

        {/* --- Total Revenue --- */}
        <div className="bg-primary/3 border border-primary/10 rounded flex p-4 pr-8">
          <img
            src={assets.totalRevenueIcon}
            alt=""
            className="max-sm:hidden h-10"
          />
          <div className="flex flex-col sm:ml-4 font-medium">
            <p className="text-blue-500 text-lg">Tổng số doanh thu</p>
            <p className="text-neutral-400 text-base">
              {Number(dashboardData.totalRevenue).toLocaleString("vi-VN")} đ
            </p>
          </div>
        </div>
      </div>

      {/* --- Recent Bookings --- */}
      <h2 className="text-xl text-blue-950/70 font-medium mb-5">
        Các đặt phòng gần đây
      </h2>

      <div className="w-full max-w-3xl text-left border border-gray-300 rounded-lg max-h-80 overflow-y-scroll">
        <table className="w-full" />
        <thead className="bg-gray-50">
          <tr>
            <th className="py-3 px-4 text-gray-800 font-medium">Người đặt</th>
            <th className="py-3 px-4 text-gray-800 font-medium">Loại phòng</th>
            <th className="py-3 px-4 text-gray-800 font-medium">Tổng số tiền</th>
            <th className="py-3 px-4 text-gray-800 font-medium">
              Trạng thái thanh toán
            </th>
          </tr>
        </thead>

        <tbody className="text-sm">
          {dashboardData.bookings.map((item, index) => (
            <tr key={index}>
              <td className="py-3 px-4 text-gray-700 border-t border-gray-300">
                {item.user.username}
              </td>
              <td className="py-3 px-4 text-gray-700 border-t border-gray-300 max-sm:hidden">
                {item.room.roomType}
              </td>

              {/* ✅ Convert tiền trong bảng */}
              <td className="py-3 px-4 text-gray-700 border-t border-gray-300 text-center">
                {Number(item.totalPrice).toLocaleString("vi-VN")} đ
              </td>

              <td className="py-3 px-4 border-t border-gray-300 text-center">
                <button
                  className={`py-1 px-3 text-xs rounded-full mx-auto ${
                    item.isPaid
                      ? "bg-green-200 text-gray-600"
                      : "bg-amber-200 text-yellow-600"
                  }`}
                >
                  {item.isPaid ? "Completed" : "Pending"}
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </div>
    </div>
  );
}

export default Dashboard;
