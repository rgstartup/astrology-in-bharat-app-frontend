import { useState, useEffect, useCallback } from "react";
import { toast } from "@repo/design/shadcn";
import { getMyPujaAppointments, updatePujaAppointmentStatus } from "@/libs/api-profile";
import { getErrorMessage } from "@repo/lib";

export const useProfilePujaLogic = (isAuthenticated: boolean, activeTab: string) => {
    const [pujaBookings, setPujaBookings] = useState<any[]>([]);
    const [loadingPuja, setLoadingPuja] = useState(false);

    const loadPujaBookings = useCallback(async () => {
        if (activeTab === "pujas" && isAuthenticated) {
            setLoadingPuja(true);
            try {
                const result = await getMyPujaAppointments();
                if (result.ok && result.data) {
                    const data = result.data as any;
                    setPujaBookings(Array.isArray(data) ? data : (data.data || []));
                }
            } catch (err) {
                console.error("Failed to load puja bookings:", err);
            } finally {
                setLoadingPuja(false);
            }
        }
    }, [activeTab, isAuthenticated]);

    useEffect(() => {
        loadPujaBookings();
    }, [loadPujaBookings]);

    const handleUpdatePujaStatus = async (id: string, status: string, extra: any = {}) => {
        const result = await updatePujaAppointmentStatus(id, { status, ...extra });
        if (!result.ok) {
            toast.error(getErrorMessage(result.error) || "Failed to update booking");
            return false;
        }
        toast.success(`Booking ${status} successfully`);
        loadPujaBookings();
        return true;
    };

    return {
        pujaBookings,
        loadingPuja,
        loadPujaBookings,
        handleUpdatePujaStatus
    };
};
