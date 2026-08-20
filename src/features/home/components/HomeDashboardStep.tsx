"use client";

import React, { useEffect, useState } from "react";
import { OrdersHistoryStep } from "@/features/orders/components/OrdersHistoryStep";
import { EnterLocationsStep } from "@/features/delivery/components/EnterLocationsStep";
import { ParcelDetailsStep } from "@/features/delivery/components/ParcelDetailsStep";
import { SubVehicleSelectionStep } from "@/features/delivery/components/SubVehicleSelectionStep";
import { SearchingPartnersStep } from "@/features/delivery/components/SearchingPartnersStep";
import { CancelSearchModal } from "@/features/delivery/components/CancelSearchModal";
import { OffersScreen } from "@/features/delivery/components/OffersScreen";
import { PaymentDetailsScreen } from "@/features/delivery/components/PaymentDetailsScreen";
import { NeedHelpScreen } from "@/features/delivery/components/NeedHelpScreen";
import { DriverAssignedStep } from "@/features/delivery/components/DriverAssignedStep";
import { ProfileScreen } from "@/features/profile/components/ProfileScreen";
import { ProfileInfoScreen } from "@/features/profile/components/ProfileInfoScreen";
import { EditTymIdScreen } from "@/features/profile/components/EditTymIdScreen";
import { SecurityScreen } from "@/features/profile/components/SecurityScreen";
import { NotificationsScreen } from "@/features/profile/components/NotificationsScreen";
import { HelpSupportScreen } from "@/features/profile/components/HelpSupportScreen";
import { LanguageScreen } from "@/features/profile/components/LanguageScreen";
import { PaymentMethodsScreen } from "@/features/profile/components/PaymentMethodsScreen";
import { ManageAddressesScreen } from "@/features/profile/components/ManageAddressesScreen";
import { AddressQrScannerModal } from "@/features/delivery/components/AddressQrScannerModal";

interface UserProfile {
  name?: string;
  phone: string;
  location?: { address?: string };
}

interface CarouselBanner {
  id: string;
  title: string;
  subtitle: string;
  buttonText: string;
  imageUrl?: string;
  bgStyle?: string;
  tag?: string;
}

interface VehicleCategory {
  id: string;
  name: string;
  iconUrl?: string;
  minWeightKg?: number;
  maxWeightKg?: number;
  subVehicles?: any[];
}

interface HomeDashboardStepProps {
  user?: UserProfile;
}

export const HomeDashboardStep: React.FC<HomeDashboardStepProps> = ({ user }) => {
  const [config, setConfig] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<"home" | "orders" | "helpers" | "profile">("home");
  const [deliveryStep, setDeliveryStep] = useState<
    "IDLE" | "ENTERING_LOCATIONS" | "PARCEL_DETAILS" | "SUB_VEHICLE_SELECTION" | "SEARCHING_PARTNERS" | "OFFERS" | "PAYMENT_DETAILS" | "NEED_HELP" | "DRIVER_ASSIGNED" | "PROFILE" | "PROFILE_INFO" | "EDIT_TYMID" | "SECURITY" | "NOTIFICATIONS" | "HELP_SUPPORT" | "LANGUAGE" | "PAYMENT_METHODS" | "MANAGE_ADDRESSES"
  >("IDLE");
  const [isCancelModalOpen, setIsCancelModalOpen] = useState<boolean>(false);
  const [isQrScannerOpen, setIsQrScannerOpen] = useState<boolean>(false);
  const [userFullProfile, setUserFullProfile] = useState<any>(null);
  const [currentOrderId, setCurrentOrderId] = useState<string>("TP-9876543210");
  const [currentPaymentStatus, setCurrentPaymentStatus] = useState<"PENDING" | "PAID">("PENDING");
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleCategory | null>(null);
  const [selectedSubVehicle, setSelectedSubVehicle] = useState<any>(null);
  const [locationsData, setLocationsData] = useState<{ pickup: any; dropoff: any } | null>(null);
  const [parcelData, setParcelData] = useState<any>(null);

  const [currentSlideIndex, setCurrentSlideIndex] = useState<number>(0);
  const [secSlideIndex, setSecSlideIndex] = useState<number>(0);
  const [isMoreModalOpen, setIsMoreModalOpen] = useState<boolean>(false);
  const [liveLocationAddress, setLiveLocationAddress] = useState<string>("");

  useEffect(() => {
    const fetchHomeConfig = async () => {
      const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
      if (!backendUrl) {
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${backendUrl}/api/config/home`);
        if (res.ok) {
          const data = await res.json();
          if (data.success) {
            setConfig(data);
          }
        }

        const userRes = await fetch(`${backendUrl}/api/users/profile?phone=${user?.phone || "9837827836"}`);
        if (userRes.ok) {
          const userData = await userRes.json();
          if (userData.success && userData.user) {
            setUserFullProfile(userData.user);
          }
        }
      } catch (err) {
        console.error("[Home Config Error]:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeConfig();
  }, [user?.phone]);

  // Fetch Browser Geolocation Address
  useEffect(() => {
    if (typeof window !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          try {
            const { latitude, longitude } = position.coords;
            const res = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`
            );
            const data = await res.json();
            if (data && data.display_name) {
              const parts = data.display_name.split(",");
              const shortAddr = parts.slice(0, 3).join(", ");
              setLiveLocationAddress(shortAddr);
            }
          } catch (e) {
            console.error("Geocoding reverse lookup error:", e);
          }
        },
        (err) => console.log("Geolocation info:", err.message),
        { timeout: 8000 }
      );
    }
  }, []);

  // Active theme variables
  const activeThemeKey = config?.activeThemeKey || "DEFAULT";
  const activeTheme = config?.activeTheme || {};

  const isRedTheme = activeThemeKey === "CHRISTMAS";
  const isT20Theme = activeThemeKey === "T20_CRICKET";
  const isDefaultTheme = activeThemeKey === "DEFAULT" || (!isRedTheme && !isT20Theme);

  // Carousels and Vehicles strictly from MongoDB database
  const carousels: CarouselBanner[] = activeTheme.carousels || [];
  const secondaryCarousels: CarouselBanner[] =
    config?.secondaryCarousels || activeTheme.secondaryCarousels || [];
  const allCategories: VehicleCategory[] = config?.vehicleCategories || [];

  // Determine grid vehicles from database
  let primaryGridVehicles: VehicleCategory[] = [];
  const hasMoreItem = allCategories.find((v) => v.id === "more");
  const nonMoreVehicles = allCategories.filter((v) => v.id !== "more");

  if (allCategories.length <= 8) {
    primaryGridVehicles = [...nonMoreVehicles];
    if (hasMoreItem) primaryGridVehicles.push(hasMoreItem);
  } else {
    primaryGridVehicles = [...nonMoreVehicles.slice(0, 7)];
    if (hasMoreItem) primaryGridVehicles.push(hasMoreItem);
  }

  // Auto-slide top carousel
  useEffect(() => {
    if (isDefaultTheme && carousels.length > 1) {
      const timer = setInterval(() => {
        setCurrentSlideIndex((prev) => (prev + 1) % carousels.length);
      }, 4000);
      return () => clearInterval(timer);
    }
  }, [carousels.length, isDefaultTheme]);

  // Auto-slide secondary carousel
  useEffect(() => {
    if (secondaryCarousels.length > 1) {
      const timer = setInterval(() => {
        setSecSlideIndex((prev) => (prev + 1) % secondaryCarousels.length);
      }, 4500);
      return () => clearInterval(timer);
    }
  }, [secondaryCarousels.length]);

  const userName = user?.name || "Arsh Prabhat";

  const handleSelectVehicle = (vehicle: VehicleCategory) => {
    if (vehicle.id === "more") {
      setIsMoreModalOpen(true);
      return;
    }
    setSelectedVehicle(vehicle);
    setDeliveryStep("ENTERING_LOCATIONS");
  };

  const handleLocationsConfirmed = (locs: { pickup: any; dropoff: any }) => {
    setLocationsData(locs);
    setDeliveryStep("PARCEL_DETAILS");
  };

  const handleConfirmParcelDetails = (pData: any) => {
    setParcelData(pData);
    if (pData.vehicle) {
      setSelectedVehicle(pData.vehicle);
    }
    setDeliveryStep("SUB_VEHICLE_SELECTION");
  };

  const handleConfirmSubVehicle = async (subVehicle: any) => {
    setSelectedSubVehicle(subVehicle);
    setDeliveryStep("SEARCHING_PARTNERS");

    const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
    const chosenVehicle = parcelData?.vehicle || selectedVehicle || { id: "bike", name: "Bike" };

    const fareAmount = subVehicle.fare || 320;
    const gstAmount = Math.round(fareAmount * 0.18);
    const totalAmount = fareAmount + gstAmount + 20;

    const orderPayload = {
      userPhone: user?.phone || "9876543210",
      pickup: {
        title: locationsData?.pickup?.title || "Pickup Address",
        address: locationsData?.pickup?.address || "Current Location",
        subAddress: locationsData?.pickup?.subAddress || "",
      },
      dropoff: {
        title: locationsData?.dropoff?.title || "Drop Address",
        address: locationsData?.dropoff?.address || "Destination Address",
        subAddress: locationsData?.dropoff?.subAddress || "",
      },
      journeyDetails: {
        vehicleType: subVehicle.name || chosenVehicle.name,
        vehicleName: chosenVehicle.name,
        distance: "12.4 km",
        duration: `${subVehicle.etaMins || 3} mins`,
        parcelType: parcelData?.parcelType || "Large Box",
      },
      paymentDetails: {
        paymentType: "Cash",
        fare: fareAmount,
        tip: 20,
        gst: gstAmount,
        total: totalAmount,
      },
      comments: parcelData?.isFragile ? "Fragile item - Handle with care" : "",
    };

    if (backendUrl) {
      try {
        const res = await fetch(`${backendUrl}/api/orders`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(orderPayload),
        });
        if (res.ok) {
          const data = await res.json();
          if (data.order && data.order.orderId) {
            setCurrentOrderId(data.order.orderId);
            // Trigger driver assignment on backend
            await fetch(`${backendUrl}/api/drivers/${data.order.orderId}/assign-driver`, { method: "POST" });
          }
        }
      } catch (e) {
        console.error("Order creation error:", e);
      }
    }
  };

  const handleConfirmCancelSearch = async (reason: string, feedback: string) => {
    setIsCancelModalOpen(false);
    const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
    if (backendUrl && currentOrderId) {
      try {
        await fetch(`${backendUrl}/api/drivers/${currentOrderId}/cancel`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cancelledBy: "USER", reason, feedback }),
        });
      } catch (e) {
        console.error("Cancel order error:", e);
      }
    }
    setDeliveryStep("IDLE");
    setActiveTab("orders");
  };

  // Render Sub-Flow Steps if active
  if (deliveryStep === "ENTERING_LOCATIONS") {
    return (
      <EnterLocationsStep
        selectedVehicle={selectedVehicle}
        userPhone={user?.phone || "9876543210"}
        userName={userName}
        onLocationsConfirmed={handleLocationsConfirmed}
        onBackToHome={() => setDeliveryStep("IDLE")}
      />
    );
  }

  if (deliveryStep === "PARCEL_DETAILS") {
    return (
      <ParcelDetailsStep
        selectedVehicle={selectedVehicle || { id: "bike", name: "Bike", maxWeightKg: 20 }}
        allVehicles={allCategories}
        onConfirmParcelDetails={handleConfirmParcelDetails}
        onBack={() => setDeliveryStep("ENTERING_LOCATIONS")}
      />
    );
  }

  if (deliveryStep === "SUB_VEHICLE_SELECTION") {
    return (
      <SubVehicleSelectionStep
        primaryVehicle={selectedVehicle}
        pickupData={locationsData?.pickup}
        dropoffData={locationsData?.dropoff}
        parcelData={parcelData}
        offerConfig={config?.priceConfirmationOffer}
        onConfirmSubVehicle={handleConfirmSubVehicle}
        onBack={() => setDeliveryStep("PARCEL_DETAILS")}
      />
    );
  }

  if (deliveryStep === "SEARCHING_PARTNERS") {
    return (
      <>
        <SearchingPartnersStep
          pickupData={locationsData?.pickup}
          dropoffData={locationsData?.dropoff}
          subVehicle={selectedSubVehicle}
          userPhone={user?.phone || "9876543210"}
          userName={userName}
          onCancelSearch={() => setIsCancelModalOpen(true)}
        />

        {/* Demo Button overlay to advance to Driver Assigned Tracking Screen */}
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
          <button
            type="button"
            onClick={() => setDeliveryStep("DRIVER_ASSIGNED")}
            className="px-5 py-2.5 rounded-full bg-slate-900 text-white font-extrabold text-xs shadow-2xl border border-slate-700 hover:bg-black transition-all"
          >
            Driver Found! (View Tracking Screen)
          </button>
        </div>

        <CancelSearchModal
          isOpen={isCancelModalOpen}
          orderId={currentOrderId}
          onConfirmCancel={handleConfirmCancelSearch}
          onKeepSearching={() => setIsCancelModalOpen(false)}
        />
      </>
    );
  }

  if (deliveryStep === "OFFERS") {
    return (
      <OffersScreen
        currentFare={selectedSubVehicle?.fare || 320}
        onApplyOffer={(coupon, disc) => {
          setDeliveryStep("SUB_VEHICLE_SELECTION");
        }}
        onBack={() => setDeliveryStep("SUB_VEHICLE_SELECTION")}
      />
    );
  }

  if (deliveryStep === "PAYMENT_DETAILS") {
    return (
      <PaymentDetailsScreen
        orderId={currentOrderId}
        fareAmount={selectedSubVehicle?.fare || 320}
        serviceFee={selectedSubVehicle?.fare || 320}
        materialsFee={120.5}
        onPaymentSuccess={(method, txId) => {
          setCurrentPaymentStatus("PAID");
          setDeliveryStep("DRIVER_ASSIGNED");
        }}
        onBack={() => setDeliveryStep("DRIVER_ASSIGNED")}
      />
    );
  }

  if (deliveryStep === "NEED_HELP") {
    return (
      <NeedHelpScreen
        orderId={currentOrderId}
        onCancelBooking={() => {
          setIsCancelModalOpen(true);
        }}
        onBack={() => setDeliveryStep("DRIVER_ASSIGNED")}
      />
    );
  }

  if (deliveryStep === "DRIVER_ASSIGNED") {
    return (
      <>
        <DriverAssignedStep
          orderId={currentOrderId}
          fareAmount={selectedSubVehicle?.fare || 320}
          paymentStatus={currentPaymentStatus}
          onBack={() => setDeliveryStep("IDLE")}
          onOpenPayment={() => setDeliveryStep("PAYMENT_DETAILS")}
          onOpenNeedHelp={() => setDeliveryStep("NEED_HELP")}
        />

        <CancelSearchModal
          isOpen={isCancelModalOpen}
          orderId={currentOrderId}
          onConfirmCancel={handleConfirmCancelSearch}
          onKeepSearching={() => setIsCancelModalOpen(false)}
        />
      </>
    );
  }

  if (deliveryStep === "PROFILE") {
    return (
      <ProfileScreen
        user={userFullProfile || { name: userName, phone: user?.phone || "9837827836", tymIdFull: "rohit@tympe.in" }}
        onNavigate={(screen) => setDeliveryStep(screen)}
        onBack={() => setDeliveryStep("IDLE")}
      />
    );
  }

  if (deliveryStep === "PROFILE_INFO") {
    return (
      <ProfileInfoScreen
        user={userFullProfile || { name: userName, phone: user?.phone || "9837827836" }}
        onSaveProfile={async (updated) => {
          const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
          if (backendUrl) {
            await fetch(`${backendUrl}/api/users/profile`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ phone: user?.phone || "9837827836", ...updated }),
            });
          }
          setUserFullProfile((prev: any) => ({ ...prev, ...updated }));
        }}
        onBack={() => setDeliveryStep("PROFILE")}
      />
    );
  }

  if (deliveryStep === "EDIT_TYMID") {
    return (
      <EditTymIdScreen
        currentHandle={userFullProfile?.tymId || "rohit"}
        tymIdSuffix={userFullProfile?.tymIdSuffix || "@tympe.in"}
        onSaveTymId={async (newHandle) => {
          const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
          if (backendUrl) {
            const res = await fetch(`${backendUrl}/api/users/tymid`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ phone: user?.phone || "9837827836", handle: newHandle }),
            });
            if (res.ok) {
              const data = await res.json();
              setUserFullProfile((prev: any) => ({ ...prev, tymId: newHandle, tymIdFull: data.tymIdFull }));
            }
          }
          setDeliveryStep("PROFILE");
        }}
        onBack={() => setDeliveryStep("PROFILE")}
      />
    );
  }

  if (deliveryStep === "SECURITY") {
    return (
      <SecurityScreen
        securitySettings={userFullProfile?.securitySettings}
        onSaveSecurity={async (settings) => {
          const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
          if (backendUrl) {
            await fetch(`${backendUrl}/api/users/security`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ phone: user?.phone || "9837827836", ...settings }),
            });
          }
        }}
        onBack={() => setDeliveryStep("PROFILE")}
      />
    );
  }

  if (deliveryStep === "NOTIFICATIONS") {
    return (
      <NotificationsScreen
        notificationPreferences={userFullProfile?.notificationPreferences}
        onSavePreferences={async (prefs) => {
          const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
          if (backendUrl) {
            await fetch(`${backendUrl}/api/users/notifications`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ phone: user?.phone || "9837827836", ...prefs }),
            });
          }
        }}
        onBack={() => setDeliveryStep("PROFILE")}
      />
    );
  }

  if (deliveryStep === "HELP_SUPPORT") {
    return (
      <HelpSupportScreen
        onLogout={() => {
          alert("Logged out successfully!");
          setDeliveryStep("IDLE");
        }}
        onBack={() => setDeliveryStep("PROFILE")}
      />
    );
  }

  if (deliveryStep === "LANGUAGE") {
    return (
      <LanguageScreen
        currentLanguage={userFullProfile?.preferredLanguage || "English"}
        onSelectLanguage={async (code, name) => {
          const backendUrl = process.env.NEXT_PUBLIC_AUTH_SERVICE_URL || process.env.NEXT_PUBLIC_BACKEND_URL;
          if (backendUrl) {
            await fetch(`${backendUrl}/api/users/language`, {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ phone: user?.phone || "9837827836", language: name }),
            });
          }
          setUserFullProfile((prev: any) => ({ ...prev, preferredLanguage: name }));
          setDeliveryStep("PROFILE");
        }}
        onBack={() => setDeliveryStep("PROFILE")}
      />
    );
  }

  if (deliveryStep === "PAYMENT_METHODS") {
    return (
      <PaymentMethodsScreen
        methods={userFullProfile?.savedPaymentMethods}
        onBack={() => setDeliveryStep("PROFILE")}
      />
    );
  }

  if (deliveryStep === "MANAGE_ADDRESSES") {
    return (
      <ManageAddressesScreen
        addresses={userFullProfile?.savedAddresses}
        onBack={() => setDeliveryStep("PROFILE")}
      />
    );
  }

  return (
    <div
      className={`w-full flex flex-col justify-between min-h-screen relative font-sans transition-all duration-500 overflow-hidden ${
        isRedTheme && activeTab === "home"
          ? "bg-[#C62828] text-white"
          : isT20Theme && activeTab === "home"
          ? "bg-gradient-to-b from-[#E2E8F0] to-[#DBEAFE] text-gray-900"
          : "bg-white text-gray-900"
      }`}
    >
      {/* Background Decorator for Christmas */}
      {isRedTheme && activeTab === "home" && (
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
      )}

      {/* Main Tab Content */}
      <div className="w-full flex-1 relative z-10">
        {activeTab === "orders" ? (
          <OrdersHistoryStep
            userPhone={user?.phone || "9876543210"}
            onBackToHome={() => setActiveTab("home")}
          />
        ) : activeTab === "helpers" ? (
          <div className="p-6 text-center pt-20">
            <h2 className="text-xl font-bold">Helpers & Drivers</h2>
            <p className="text-sm text-gray-500 mt-2">No helpers assigned right now.</p>
          </div>
        ) : (
          /* TAB 1: HOME DASHBOARD */
          <div className="w-full pb-24 px-5 pt-8 overflow-y-auto">
            {/* Header: User Greeting & Location */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-amber-200 text-amber-900 font-extrabold flex items-center justify-center text-sm shadow-xs border border-amber-300">
                  {userName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h1 className="text-sm font-black tracking-tight leading-tight">
                    Good Morning {userName.split(" ")[0]}!
                  </h1>
                  <p className="text-[11px] font-semibold opacity-80 flex items-center gap-1 mt-0.5 truncate max-w-[200px]">
                    <svg className="w-3 h-3 text-[#FF5722] shrink-0" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                    <span className="truncate">{liveLocationAddress || user?.location?.address || "Delhi NCR, India"}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                    isRedTheme ? "bg-white/20 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Dynamic Headline */}
            <div className="mb-4">
              <h2 className="text-xl font-black tracking-tight leading-snug">
                {isRedTheme ? (
                  <>
                    Delivering Gifts <span className="text-white">Like Santa</span>
                  </>
                ) : (
                  <>
                    Book Your Next <span className="text-[#FF5722]">Delivery</span>
                  </>
                )}
              </h2>
            </div>

            {/* Search Bar */}
            <div className="w-full relative mb-5">
              <input
                type="text"
                readOnly
                onClick={() => handleSelectVehicle(allCategories[0] || { id: "bike", name: "Bike" })}
                placeholder="Search vehicle or location..."
                className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-xs font-semibold pl-4 pr-10 py-3 rounded-2xl shadow-xs cursor-pointer focus:outline-none focus:border-[#FF5722]"
              />
              <svg className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* T20 Cricket Hero Offer Banner */}
            {isT20Theme && (
              <div className="w-full bg-gradient-to-r from-amber-100 to-sky-100 border border-amber-200 rounded-3xl p-4 mb-5 shadow-sm text-gray-900">
                <span className="px-2.5 py-0.5 rounded-full text-[9px] font-black bg-blue-600 text-white uppercase tracking-wider mb-1.5 inline-block">
                  Special Offer
                </span>
                <h4 className="text-sm font-black text-blue-950 leading-none mb-1">
                  T20 CRICKET OFFER
                </h4>
                <p className="text-xs font-semibold text-blue-900 leading-tight">
                  Flat 20% off on each delivery during match time
                </p>
              </div>
            )}

            {/* Christmas Santa Hero Banner */}
            {isRedTheme && (
              <div className="w-full bg-red-900/40 border border-red-400/30 rounded-3xl p-4 mb-5 shadow-sm text-white">
                <h4 className="text-sm font-black leading-tight mb-1">
                  Delivering Gifts Like Santa
                </h4>
                <p className="text-xs text-red-100">
                  Special holiday deliveries 24/7
                </p>
              </div>
            )}

            {/* PRIMARY CAROUSEL CARD SLIDER (ONLY IN DEFAULT THEME) */}
            {isDefaultTheme && carousels.length > 0 && (
              <div className="w-full mb-6">
                {(() => {
                  const currBanner = carousels[currentSlideIndex % carousels.length];
                  return (
                    <div className="w-full rounded-[28px] p-5 text-white shadow-xl relative overflow-hidden bg-gradient-to-br from-[#0F172A] via-[#111827] to-[#1E1B4B] border border-slate-800 transition-all duration-500">
                      <div className="flex justify-between items-start mb-3">
                        <div className="w-20 h-14 flex items-center justify-center">
                          <svg className="w-16 h-12 text-amber-400" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4z" />
                          </svg>
                        </div>
                        <p className="text-xs text-slate-300 max-w-[55%] text-right font-medium leading-relaxed">
                          {currBanner.subtitle}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                        <h4 className="text-sm font-extrabold text-white truncate max-w-[170px]">
                          {currBanner.title}
                        </h4>
                        <button
                          type="button"
                          onClick={() => handleSelectVehicle(allCategories[0] || { id: "bike", name: "Bike" })}
                          className="px-4 py-2 rounded-xl bg-[#FF5722] hover:bg-[#F4511E] text-white text-xs font-black transition-all shadow-md active:scale-95"
                        >
                          {currBanner.buttonText || "Book Now"}
                        </button>
                      </div>
                    </div>
                  );
                })()}

                {carousels.length > 1 && (
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    {carousels.map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === currentSlideIndex % carousels.length ? "w-5 bg-[#FF5722]" : "w-1.5 bg-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* VEHICLE CATEGORY GRID */}
            <div className="mb-6">
              <h3 className="text-xs font-black uppercase text-gray-400 tracking-wider mb-3">
                Choose Vehicle Category
              </h3>
              <div className="grid grid-cols-4 gap-2.5">
                {primaryGridVehicles.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => handleSelectVehicle(cat)}
                    className="bg-white p-3 rounded-2xl border border-gray-200/80 hover:border-[#FF5722] flex flex-col items-center justify-center gap-1.5 shadow-2xs text-gray-900 cursor-pointer transition-all active:scale-95"
                  >
                    <div className="w-10 h-10 rounded-xl bg-orange-50/60 flex items-center justify-center text-[#FF5722]">
                      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4z" />
                      </svg>
                    </div>
                    <span className="text-xs font-bold text-center truncate w-full text-gray-800">
                      {cat.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* SECONDARY CAROUSEL CARD SLIDER (BELOW VEHICLE GRID) */}
            {secondaryCarousels.length > 0 && (
              <div className="w-full mb-6">
                {(() => {
                  const secBanner = secondaryCarousels[secSlideIndex % secondaryCarousels.length];
                  return (
                    <div className="w-full rounded-[26px] p-5 text-white shadow-lg relative overflow-hidden bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 border border-blue-800/80 transition-all duration-500">
                      <div className="flex justify-between items-start mb-3">
                        <span className="px-3 py-1 rounded-full text-[10px] font-black bg-blue-500/30 text-blue-200 border border-blue-400/40 uppercase tracking-widest">
                          {secBanner.tag || "FEATURED"}
                        </span>
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-blue-300">
                          <svg className="w-4 h-4 text-blue-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                          </svg>
                        </div>
                      </div>

                      <h4 className="text-lg font-extrabold text-white mb-1 tracking-tight">
                        {secBanner.title}
                      </h4>
                      <p className="text-xs text-blue-100/90 font-medium mb-4 leading-relaxed max-w-[85%]">
                        {secBanner.subtitle}
                      </p>

                      <div className="flex items-center justify-end">
                        <button
                          type="button"
                          onClick={() => handleSelectVehicle(allCategories[0] || { id: "tempo", name: "Tempo" })}
                          className="px-5 py-2 rounded-xl bg-white text-blue-950 hover:bg-blue-50 text-xs font-extrabold transition-all shadow-md active:scale-95"
                        >
                          {secBanner.buttonText || "Explore Now"}
                        </button>
                      </div>
                    </div>
                  );
                })()}

                {secondaryCarousels.length > 1 && (
                  <div className="flex items-center justify-center gap-1.5 mt-2">
                    {secondaryCarousels.map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === secSlideIndex % secondaryCarousels.length ? "w-5 bg-blue-500" : "w-1.5 bg-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Floating Bottom Navigation Bar */}
      <div className="fixed bottom-3 left-1/2 -translate-x-1/2 z-40 w-[92%] max-w-md">
        <div className="bg-white/95 backdrop-blur-md rounded-full border border-gray-200 shadow-2xl px-6 py-2.5 flex items-center justify-between text-xs font-extrabold text-gray-600">
          <button
            type="button"
            onClick={() => setActiveTab("home")}
            className={`flex flex-col items-center gap-0.5 transition-colors ${
              activeTab === "home" ? "text-[#FF5722]" : "hover:text-gray-900"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 00-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-[10px]">Home</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={`flex flex-col items-center gap-0.5 transition-colors ${
              activeTab === "orders" ? "text-[#FF5722]" : "hover:text-gray-900"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="text-[10px]">Orders</span>
          </button>

          {/* Address QR Scanner Floating Orange Center Button */}
          <button
            type="button"
            onClick={() => setIsQrScannerOpen(true)}
            className="w-11 h-11 rounded-full bg-gradient-to-r from-[#FF5722] to-[#FF7043] text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform -mt-5 border-4 border-white"
            title="Scan Address QR Code"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 3h8v8H3V3zm2 2v4h4V5H5zm8-2h8v8h-8V3zm2 2v4h4V5h-4zM3 13h8v8H3v-8zm2 2v4h4v-4H5zm13-2h3v2h-3v-2zm-3 0h2v3h-2v-3zm3 3h3v5h-3v-5zm-3 2h2v3h-2v-3zm-3-2h2v5h-2v-5z" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("helpers")}
            className={`flex flex-col items-center gap-0.5 transition-colors ${
              activeTab === "helpers" ? "text-[#FF5722]" : "hover:text-gray-900"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="text-[10px]">Helpers</span>
          </button>

          <button
            type="button"
            onClick={() => setDeliveryStep("PROFILE")}
            className={`flex flex-col items-center gap-0.5 transition-colors ${
              activeTab === "profile" ? "text-[#FF5722]" : "hover:text-gray-900"
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
            <span className="text-[10px]">Profile</span>
          </button>
        </div>
      </div>

      {/* Address QR Code Scanner Modal */}
      <AddressQrScannerModal
        isOpen={isQrScannerOpen}
        onClose={() => setIsQrScannerOpen(false)}
        onAddressScanned={(scanned) => {
          setIsQrScannerOpen(false);
          setLocationsData({
            pickup: { title: "Current Location", address: liveLocationAddress || "Delhi NCR, India", subAddress: "" },
            dropoff: { title: scanned.title, address: scanned.address, subAddress: scanned.subAddress },
          });
          setDeliveryStep("PARCEL_DETAILS");
        }}
      />

      {/* More Vehicle Categories Modal */}
      {isMoreModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/60 backdrop-blur-xs p-4 font-sans animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl space-y-4 border border-gray-100 animate-scaleUp">
            <div className="flex items-center justify-between pb-2 border-b border-gray-100">
              <h3 className="text-sm font-black text-gray-900">All Vehicle Categories</h3>
              <button
                type="button"
                onClick={() => setIsMoreModalOpen(false)}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold flex items-center justify-center text-sm"
              >
                X
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 max-h-60 overflow-y-auto">
              {allCategories
                .filter((v) => v.id !== "more")
                .map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => {
                      setIsMoreModalOpen(false);
                      handleSelectVehicle(cat);
                    }}
                    className="p-3 bg-gray-50 hover:bg-orange-50 border border-gray-200 hover:border-[#FF5722] rounded-2xl flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors text-center"
                  >
                    <svg className="w-6 h-6 text-[#FF5722]" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4z" />
                    </svg>
                    <span className="text-xs font-bold text-gray-800">{cat.name}</span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
