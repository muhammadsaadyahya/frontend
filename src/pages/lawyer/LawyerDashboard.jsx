import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getCases } from "../../store/slices/caseSlice";
import { getDocuments } from "../../store/slices/documentSlice";
import {
  Scale,
  FileText,
  Users,
  TrendingUp,
  Clock,
  CheckCircle,
  Bot,
  Download,
} from "lucide-react";

const LawyerDashboard = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const { cases } = useSelector((state) => state.cases);
  const { documents } = useSelector((state) => state.documents);

  useEffect(() => {
    dispatch(getCases());
    dispatch(getDocuments());
  }, [dispatch]);

  const stats = [
    {
      name: "Total Cases",
      value: cases?.length || 0,
      icon: Scale,
      color: "bg-blue-500",
      textColor: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      name: "Active Cases",
      value: cases?.filter((c) => c.status === "active")?.length || 0,
      icon: TrendingUp,
      color: "bg-green-500",
      textColor: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      name: "Total Clients",
      value: new Set(cases?.map((c) => c.client?._id)).size || 0,
      icon: Users,
      color: "bg-purple-500",
      textColor: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      name: "Documents",
      value: documents?.length || 0,
      icon: FileText,
      color: "bg-orange-500",
      textColor: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  const recentCases = cases?.slice(0, 5) || [];

  const getStatusColor = (status) => {
    const colors = {
      active: "bg-green-100 text-green-800",
      pending: "bg-yellow-100 text-yellow-800",
      closed: "bg-gray-100 text-gray-800",
      resolved: "bg-blue-100 text-blue-800",
    };
    return colors[status] || "bg-gray-100 text-gray-800";
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, Attorney {user?.fullName}!
        </h1>
        <p className="text-indigo-100">
          Here's an overview of your cases and clients.
        </p>
      </div>

      {/* Stats Grid */}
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

      {/* AI Tools Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl shadow-md p-6 border-2 border-purple-200">
          <div className="flex items-start gap-4">
            <div className="bg-purple-600 p-3 rounded-lg">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                AI Case Analysis
              </h3>
              <p className="text-gray-600 mb-4 text-sm">
                Use AI to predict case outcomes, analyze documents, and get
                strategic insights.
              </p>
              <Link
                to="/lawyer/ai-assistant"
                className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-sm"
              >
                <Bot className="w-4 h-4 mr-2" />
                Open AI Assistant
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl shadow-md p-6 border-2 border-green-200">
          <div className="flex items-start gap-4">
            <div className="bg-green-600 p-3 rounded-lg">
              <Download className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Generate PDF Reports
              </h3>
              <p className="text-gray-600 mb-4 text-sm">
                Create professional case summaries and client briefs in PDF
                format.
              </p>
              <button className="inline-flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition text-sm">
                <Download className="w-4 h-4 mr-2" />
                Generate Report
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Cases */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-md">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">Recent Cases</h2>
              <Link
                to="/lawyer/cases"
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
              >
                View All →
              </Link>
            </div>
          </div>
          <div className="divide-y divide-gray-100">
            {recentCases.length > 0 ? (
              recentCases.map((caseItem) => (
                <Link
                  key={caseItem._id}
                  to={`/lawyer/cases/${caseItem._id}`}
                  className="block p-6 hover:bg-gray-50 transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-gray-900">
                          {caseItem.title}
                        </h3>
                        <span
                          className={`px-2 py-1 text-xs rounded-full ${getStatusColor(
                            caseItem.status
                          )}`}
                        >
                          {caseItem.status}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {caseItem.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span>Client: {caseItem.client?.fullName}</span>
                        <span>•</span>
                        <span>
                          {new Date(caseItem.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="p-12 text-center">
                <Scale className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-600">No cases assigned yet</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Quick Actions
          </h2>
          <div className="space-y-3">
            <Link
              to="/lawyer/cases"
              className="flex items-center gap-3 p-3 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition"
            >
              <Scale className="w-5 h-5" />
              <span className="font-medium">View All Cases</span>
            </Link>
            <Link
              to="/lawyer/documents"
              className="flex items-center gap-3 p-3 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition"
            >
              <FileText className="w-5 h-5" />
              <span className="font-medium">Documents</span>
            </Link>
            <Link
              to="/lawyer/clients"
              className="flex items-center gap-3 p-3 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition"
            >
              <Users className="w-5 h-5" />
              <span className="font-medium">Client List</span>
            </Link>
            <Link
              to="/lawyer/chat"
              className="flex items-center gap-3 p-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"
            >
              <MessageSquare className="w-5 h-5" />
              <span className="font-medium">Messages</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Upcoming Deadlines */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Upcoming Deadlines
        </h2>
        <div className="space-y-3">
          {cases
            ?.filter((c) => c.deadlines && c.deadlines.length > 0)
            .slice(0, 3)
            .map((caseItem) =>
              caseItem.deadlines.map((deadline, idx) => (
                <div
                  key={`${caseItem._id}-${idx}`}
                  className="flex items-center gap-3 p-3 bg-red-50 rounded-lg"
                >
                  <Clock className="w-5 h-5 text-red-600" />
                  <div className="flex-1">
                    <p className="font-medium text-gray-900">
                      {deadline.title}
                    </p>
                    <p className="text-sm text-gray-600">{caseItem.title}</p>
                  </div>
                  <span className="text-sm text-red-600 font-medium">
                    {new Date(deadline.date).toLocaleDateString()}
                  </span>
                </div>
              ))
            )}
          {!cases?.some((c) => c.deadlines && c.deadlines.length > 0) && (
            <div className="text-center py-8">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
              <p className="text-gray-600">No upcoming deadlines</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LawyerDashboard;
