import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getCases } from "../../store/slices/caseSlice";
import { getDocuments } from "../../store/slices/documentSlice";
import {
  Scale,
  FileText,
  TrendingUp,
  Clock,
  AlertCircle,
  CheckCircle,
  Bot,
  Plus,
} from "lucide-react";

const ClientDashboard = () => {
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
      name: "Pending Cases",
      value: cases?.filter((c) => c.status === "pending")?.length || 0,
      icon: Clock,
      color: "bg-yellow-500",
      textColor: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      name: "Documents",
      value: documents?.length || 0,
      icon: FileText,
      color: "bg-purple-500",
      textColor: "text-purple-600",
      bgColor: "bg-purple-50",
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
          Welcome back, {user?.fullName}!
        </h1>
        <p className="text-indigo-100">
          Here's what's happening with your legal cases today.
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

      {/* AI Recommendations Widget */}
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl shadow-md p-6 border-2 border-purple-200">
        <div className="flex items-start gap-4">
          <div className="bg-purple-600 p-3 rounded-lg">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              AI Recommendations
            </h3>
            <p className="text-gray-600 mb-4">
              Get intelligent insights and recommendations for your cases based
              on historical data and legal precedents.
            </p>
            <Link
              to="/client/ai-assistant"
              className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
            >
              <Bot className="w-4 h-4 mr-2" />
              Explore AI Features
            </Link>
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
                to="/client/cases"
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
                  to={`/client/cases/${caseItem._id}`}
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
                        <span>Case ID: #{caseItem.caseNumber}</span>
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
                <p className="text-gray-600 mb-4">No cases yet</p>
                <Link
                  to="/client/cases/new"
                  className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Create New Case
                </Link>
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
              to="/client/cases/new"
              className="flex items-center gap-3 p-3 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition"
            >
              <Plus className="w-5 h-5" />
              <span className="font-medium">New Case</span>
            </Link>
            <Link
              to="/client/documents/upload"
              className="flex items-center gap-3 p-3 bg-green-50 text-green-600 rounded-lg hover:bg-green-100 transition"
            >
              <FileText className="w-5 h-5" />
              <span className="font-medium">Upload Document</span>
            </Link>
            <Link
              to="/client/chat"
              className="flex items-center gap-3 p-3 bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100 transition"
            >
              <MessageSquare className="w-5 h-5" />
              <span className="font-medium">Message Lawyer</span>
            </Link>
            <Link
              to="/client/ai-assistant"
              className="flex items-center gap-3 p-3 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition"
            >
              <Bot className="w-5 h-5" />
              <span className="font-medium">Ask AI Assistant</span>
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
                  <AlertCircle className="w-5 h-5 text-red-600" />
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

export default ClientDashboard;
