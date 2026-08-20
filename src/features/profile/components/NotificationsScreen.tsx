"use client";

import React, { useState } from "react";

interface NotificationPrefs {
  enableAll?: boolean;
  newBooking?: boolean;
  orderUpdates?: boolean;
  deliveryCompleted?: boolean;
  offersDiscounts?: boolean;
  tipsRewards?: boolean;
  serviceAnnouncements?: boolean;
}

interface NotificationsScreenProps {
  notificationPreferences?: NotificationPrefs;
  onSavePreferences: (prefs: NotificationPrefs) => void;
  onBack: () => void;
}

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  notificationPreferences = {
    enableAll: true,
    newBooking: true,
    orderUpdates: true,
    deliveryCompleted: true,
    offersDiscounts: true,
    tipsRewards: false,
    serviceAnnouncements: true,
  },
  onSavePreferences,
  onBack,
}) => {
  const [prefs, setPrefs] = useState<NotificationPrefs>(notificationPreferences);

  const toggleKey = (key: keyof NotificationPrefs, val: boolean) => {
    let updated: NotificationPrefs = { ...prefs, [key]: val };
    if (key === "enableAll") {
      updated = {
        enableAll: val,
        newBooking: val,
        orderUpdates: val,
        deliveryCompleted: val,
        offersDiscounts: val,
        tipsRewards: val,
        serviceAnnouncements: val,
      };
    }
    setPrefs(updated);
    onSavePreferences(updated);
  };

  return (
    <div className="w-full min-h-screen bg-slate-50 font-sans flex flex-col justify-between pb-8">
      {/* Top Header */}
      <div className="bg-white px-5 py-4 border-b border-gray-200 flex items-center gap-4 sticky top-0 z-20 shadow-xs">
        <button
          type="button"
          onClick={onBack}
          className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-700 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h2 className="text-base font-extrabold text-gray-900">Notifications</h2>
      </div>

      <div className="flex-1 px-4 py-5 space-y-5 max-w-md mx-auto w-full">
        {/* Master Toggle Card */}
        <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-sm flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-orange-50 border border-orange-100 flex items-center justify-center text-[#FF5722] text-sm">
              🔔
            </div>
            <div>
              <h4 className="text-xs font-black text-gray-900">Enable All Notifications</h4>
              <p className="text-[10px] text-gray-500 font-medium">Turn on all notifications</p>
            </div>
          </div>

          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={prefs.enableAll !== false}
              onChange={(e) => toggleKey("enableAll", e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF5722]" />
          </label>
        </div>

        {/* Section 1: Order & Delivery */}
        <div className="space-y-2">
          <p className="text-[11px] font-black uppercase text-gray-400 tracking-wider">Order & Delivery</p>
          <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between p-2 rounded-2xl border border-gray-100 bg-gray-50/60">
              <div>
                <h4 className="text-xs font-black text-gray-900">New Booking</h4>
                <p className="text-[10px] text-gray-500 font-medium">Get notified for new bookings</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefs.newBooking !== false}
                  onChange={(e) => toggleKey("newBooking", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF5722]" />
              </label>
            </div>

            <div className="flex items-center justify-between p-2 rounded-2xl border border-gray-100 bg-gray-50/60">
              <div>
                <h4 className="text-xs font-black text-gray-900">Order Updates</h4>
                <p className="text-[10px] text-gray-500 font-medium">Updates on orders & deliveries</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefs.orderUpdates !== false}
                  onChange={(e) => toggleKey("orderUpdates", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF5722]" />
              </label>
            </div>

            <div className="flex items-center justify-between p-2 rounded-2xl border border-gray-100 bg-gray-50/60">
              <div>
                <h4 className="text-xs font-black text-gray-900">Delivery Completed</h4>
                <p className="text-[10px] text-gray-500 font-medium">When a delivery is completed</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefs.deliveryCompleted !== false}
                  onChange={(e) => toggleKey("deliveryCompleted", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF5722]" />
              </label>
            </div>
          </div>
        </div>

        {/* Section 2: Promotions & Offers */}
        <div className="space-y-2">
          <p className="text-[11px] font-black uppercase text-gray-400 tracking-wider">Promotions & Offers</p>
          <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between p-2 rounded-2xl border border-gray-100 bg-gray-50/60">
              <div>
                <h4 className="text-xs font-black text-gray-900">Offers & Discounts</h4>
                <p className="text-[10px] text-gray-500 font-medium">Receive offers and discounts</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefs.offersDiscounts !== false}
                  onChange={(e) => toggleKey("offersDiscounts", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF5722]" />
              </label>
            </div>

            <div className="flex items-center justify-between p-2 rounded-2xl border border-gray-100 bg-gray-50/60">
              <div>
                <h4 className="text-xs font-black text-gray-900">Tips & Rewards</h4>
                <p className="text-[10px] text-gray-500 font-medium">Updates on tips and rewards</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefs.tipsRewards === true}
                  onChange={(e) => toggleKey("tipsRewards", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF5722]" />
              </label>
            </div>
          </div>
        </div>

        {/* Section 3: System Alerts */}
        <div className="space-y-2">
          <p className="text-[11px] font-black uppercase text-gray-400 tracking-wider">System Alerts</p>
          <div className="bg-white rounded-3xl p-4 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between p-2 rounded-2xl border border-gray-100 bg-gray-50/60">
              <div>
                <h4 className="text-xs font-black text-gray-900">Service Announcements</h4>
                <p className="text-[10px] text-gray-500 font-medium">Important service updates</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={prefs.serviceAnnouncements !== false}
                  onChange={(e) => toggleKey("serviceAnnouncements", e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#FF5722]" />
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
