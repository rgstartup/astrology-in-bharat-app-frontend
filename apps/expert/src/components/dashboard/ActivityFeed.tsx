import React, { useEffect, useState } from "react";
import { User as UserIcon, Clock as ClockIcon } from "@repo/design/lucide";
const User = UserIcon as any;
const Clock = ClockIcon as any;
import { getRecentSessions } from "@/features/dashboard/api";
import { format, formatDistanceToNow } from "date-fns";
import { ActivitySkeleton } from "./DashboardSkeletons";
import RecentActivityEmpty from "@/app/[locale]/dashboard/(root)/@recent-activity/RecentActivityEmpty";

interface Activity {
  name: string;
  action: string;
  time: string;
  relativeTime: string;
  avatar?: string;
}

export const RecentActivity: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchActivities = async () => {
      try {
        const sessions = await getRecentSessions();
        if (!sessions) return;

        const recent5 = sessions.slice(0, 5).map((session) => {
          const date = new Date(
            session.created_at || session.createdAt || Date.now(),
          );
          return {
            name:
              session.user?.name ||
              session.client?.user?.name ||
              session.client?.name ||
              "Client",
            action: "consultation",
            time: format(date, "h:mm a"),
            relativeTime: formatDistanceToNow(date, { addSuffix: true }),
            avatar:
              session.client?.profile_picture ||
              session.client?.avatar ||
              session.user?.profile_picture ||
              session.user?.avatar ||
              session.user?.profile_client?.profile_picture ||
              session.client?.user?.profile_picture ||
              session.client?.user?.avatar ||
              session.user_image ||
              session.user_avatar ||
              session.image ||
              undefined,
          };
        });
        setActivities(recent5);
      } catch (error) {
        console.error("Failed to fetch recent activities:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchActivities();
  }, []);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-orange-500 h-full">
      <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
        <Clock className="w-5 h-5 text-[#fd6410]" />
        Recent Activity
      </h3>
      <div className="space-y-2">
        {loading ? (
          <ActivitySkeleton />
        ) : activities.length > 0 ? (
          activities.map((activity, index) => (
            <div
              key={index}
              className="flex items-start space-x-4 p-3 rounded-xl hover:bg-orange-50/50 transition border border-transparent hover:border-orange-100"
            >
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center shrink-0 overflow-hidden">
                {activity.avatar ? (
                  <img
                    src={activity.avatar}
                    alt={activity.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-5 h-5 text-[#fd6410]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900 leading-tight">
                  <span className="font-bold text-[#fd6410]">
                    {activity.time}
                  </span>{" "}
                  consult to{" "}
                  <span className="font-semibold text-gray-900">
                    {activity.name}
                  </span>
                </p>
                <p className="text-[10px] font-medium text-gray-700 mt-1 flex items-center gap-1">
                  {activity.relativeTime}
                </p>
              </div>
            </div>
          ))
        ) : (
          <RecentActivityEmpty />
        )}
      </div>
    </div>
  );
};
