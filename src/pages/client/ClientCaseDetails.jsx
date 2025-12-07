import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getCaseById } from "../../store/slices/caseSlice";
import {
  ArrowLeft,
  Calendar,
  User,
  FileText,
  Clock,
  CheckCircle,
  AlertCircle,
  MessageSquare,
} from "lucide-react";

const ClientCaseDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { currentCase, isLoading } = useSelector((state) => state.cases);

  useEffect(() => {
    if (id) {
      dispatch(getCaseById(id));
    }
  }, [dispatch, id]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (!currentCase) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">Case not found</p>
        <Link
          to="/client/cases"
          className="text-indigo-600 hover:text-indigo-700 mt-4 inline-block"
        >
          ← Back to Cases
        </Link>
      </div>
    );
  }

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
      {/* Back Button */}
      <Link
        to="/client/cases"
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900"
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Cases
      </Link>

      {/* Case Header */}
      <div className="bg-white rounded-xl shadow-lg p-8">
        <div className="flex items-start justify-between mb-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-3xl font-bold text-gray-900">
                {currentCase.title}
              </h1>
              <span
                className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusColor(
                  currentCase.status
                )}`}
              >
                {currentCase.status}
              </span>
            </div>
            <p className="text-gray-600">Case #{currentCase.caseNumber}</p>
          </div>
          <Link
            to="/client/chat"
            className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
          >
            <MessageSquare className="w-4 h-4" />
            Contact Lawyer
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 pt-6 border-t border-gray-200">
          <div>
            <p className="text-sm text-gray-600 mb-1">Case Type</p>
            <p className="font-semibold text-gray-900 capitalize">
              {currentCase.caseType}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Filed Date</p>
            <p className="font-semibold text-gray-900">
              {new Date(currentCase.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600 mb-1">Assigned Lawyer</p>
            <p className="font-semibold text-gray-900">
              {currentCase.lawyer?.fullName || "Not assigned yet"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Case Description
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {currentCase.description}
            </p>
          </div>

          {/* Timeline */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Case Timeline
            </h2>
            <div className="space-y-4">
              {currentCase.timeline && currentCase.timeline.length > 0 ? (
                currentCase.timeline.map((event, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 bg-indigo-600 rounded-full"></div>
                      {index !== currentCase.timeline.length - 1 && (
                        <div className="w-0.5 h-full bg-indigo-200"></div>
                      )}
                    </div>
                    <div className="flex-1 pb-6">
                      <p className="font-semibold text-gray-900">
                        {event.title}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        {event.description}
                      </p>
                      <p className="text-xs text-gray-500 mt-2">
                        {new Date(event.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-600 text-center py-4">
                  No timeline events yet
                </p>
              )}
            </div>
          </div>

          {/* Documents */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">Documents</h2>
              <Link
                to="/client/documents"
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
              >
                View All →
              </Link>
            </div>
            <div className="space-y-3">
              {currentCase.documents && currentCase.documents.length > 0 ? (
                currentCase.documents.map((doc, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                  >
                    <FileText className="w-5 h-5 text-gray-600" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{doc.name}</p>
                      <p className="text-xs text-gray-500">{doc.size}</p>
                    </div>
                    <button className="text-indigo-600 hover:text-indigo-700 text-sm font-medium">
                      Download
                    </button>
                  </div>
                ))
              ) : (
                <p className="text-gray-600 text-center py-4">
                  No documents uploaded yet
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Milestones */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Milestones</h2>
            <div className="space-y-3">
              {currentCase.milestones && currentCase.milestones.length > 0 ? (
                currentCase.milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start gap-3">
                    {milestone.completed ? (
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    ) : (
                      <div className="w-5 h-5 border-2 border-gray-300 rounded-full mt-0.5"></div>
                    )}
                    <div>
                      <p
                        className={`font-medium ${
                          milestone.completed
                            ? "text-gray-500 line-through"
                            : "text-gray-900"
                        }`}
                      >
                        {milestone.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {new Date(milestone.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-600 text-sm">No milestones yet</p>
              )}
            </div>
          </div>

          {/* Deadlines */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Upcoming Deadlines
            </h2>
            <div className="space-y-3">
              {currentCase.deadlines && currentCase.deadlines.length > 0 ? (
                currentCase.deadlines.map((deadline, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 p-3 bg-red-50 rounded-lg"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">
                        {deadline.title}
                      </p>
                      <p className="text-sm text-red-600 mt-1">
                        {new Date(deadline.date).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-600 text-sm">No deadlines set</p>
              )}
            </div>
          </div>

          {/* Lawyer Info */}
          {currentCase.lawyer && (
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">
                Your Lawyer
              </h2>
              <div className="flex items-center gap-3 mb-4">
                <img
                  src={
                    currentCase.lawyer.avatar ||
                    `https://ui-avatars.com/api/?name=${currentCase.lawyer.fullName}`
                  }
                  alt={currentCase.lawyer.fullName}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <p className="font-semibold text-gray-900">
                    {currentCase.lawyer.fullName}
                  </p>
                  <p className="text-sm text-gray-600">
                    {currentCase.lawyer.email}
                  </p>
                </div>
              </div>
              <Link
                to="/client/chat"
                className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
              >
                <MessageSquare className="w-4 h-4" />
                Send Message
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ClientCaseDetails;
