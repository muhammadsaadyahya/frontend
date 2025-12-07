// Re-export ClientCases as LawyerCases with minor modifications
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { getCases } from "../../store/slices/caseSlice";
import { Scale, Search, Filter, Eye } from "lucide-react";

const LawyerCases = () => {
  const dispatch = useDispatch();
  const { cases, isLoading } = useSelector((state) => state.cases);
  const [searchTerm, setSearchTerm] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    dispatch(getCases());
  }, [dispatch]);

  const filteredCases = cases?.filter((c) => {
    const matchesSearch = c.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesFilter = filter === "all" || c.status === filter;
    return matchesSearch && matchesFilter;
  });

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
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Cases</h1>
        <p className="text-gray-600 mt-1">Manage your client cases</p>
      </div>

      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search cases..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
            >
              <option value="all">All Cases</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredCases && filteredCases.length > 0 ? (
          filteredCases.map((caseItem) => (
            <div
              key={caseItem._id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <Scale className="w-8 h-8 text-indigo-600" />
                  <span
                    className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusColor(
                      caseItem.status
                    )}`}
                  >
                    {caseItem.status}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {caseItem.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                  {caseItem.description}
                </p>
                <div className="space-y-2 text-sm text-gray-500 mb-4">
                  <div className="flex justify-between">
                    <span>Client:</span>
                    <span className="font-medium">
                      {caseItem.client?.fullName}
                    </span>
                  </div>
                </div>
                <Link
                  to={`/lawyer/cases/${caseItem._id}`}
                  className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition"
                >
                  <Eye className="w-4 h-4" />
                  View Details
                </Link>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full bg-white rounded-xl shadow-md p-12 text-center">
            <Scale className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600">No cases assigned yet</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LawyerCases;
