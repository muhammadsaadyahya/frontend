import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAllUsers } from "../../store/slices/userSlice";
import { getCases } from "../../store/slices/caseSlice";
import { Users, Scale, TrendingUp, Activity } from "lucide-react";

const AdminDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { users } = useSelector((state) => state.users);
  const { cases } = useSelector((state) => state.cases);

  useEffect(() => {
    dispatch(getAllUsers());
    dispatch(getCases());
  }, [dispatch]);

  const stats = [
    {
      name: "Total Users",
      value: users?.length || 0,
      icon: Users,
      color: "bg-blue-500",
      textColor: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      name: "Total Cases",
      value: cases?.length || 0,
      icon: Scale,
      color: "bg-green-500",
      textColor: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      name: "Active Lawyers",
      value: users?.filter((u) => u.role === "lawyer")?.length || 0,
      icon: TrendingUp,
      color: "bg-purple-500",
      textColor: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      name: "Active Clients",
      value: users?.filter((u) => u.role === "client")?.length || 0,
      icon: Activity,
      color: "bg-orange-500",
      textColor: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Admin Dashboard</h1>
        <p className="text-indigo-100">
          Welcome back, {user?.fullName}! Manage users and oversee platform
          activity.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.name}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">
                    {stat.name}
                  </p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <Icon className={`w-8 h-8 ${stat.textColor}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Platform Analytics
          </h2>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">New Users (This Month)</span>
              <span className="font-bold text-gray-900">
                {users?.filter(
                  (u) =>
                    new Date(u.createdAt) >
                    new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
                )?.length || 0}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Active Cases</span>
              <span className="font-bold text-gray-900">
                {cases?.filter((c) => c.status === "active")?.length || 0}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Pending Cases</span>
              <span className="font-bold text-gray-900">
                {cases?.filter((c) => c.status === "pending")?.length || 0}
              </span>
            </div>
            <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-700">Resolved Cases</span>
              <span className="font-bold text-gray-900">
                {cases?.filter((c) => c.status === "resolved")?.length || 0}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <a
              href="/admin/users"
              className="flex items-center gap-3 p-3 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition"
            >
              <Users className="w-5 h-5" />
              <span className="font-medium">Manage Users</span>
            </a>
            <a
              href="/admin/cases"
              className="flex items-center gap-3 p-3 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition"
            >
              <Scale className="w-5 h-5" />
              <span className="font-medium">View All Cases</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
