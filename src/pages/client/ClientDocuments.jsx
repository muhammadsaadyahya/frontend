import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getDocuments,
  uploadDocument,
  deleteDocument,
} from "../../store/slices/documentSlice";
import {
  FileText,
  Upload,
  Search,
  Download,
  Trash2,
  Eye,
  Bot,
} from "lucide-react";
import axios from "axios";

const ClientDocuments = () => {
  const dispatch = useDispatch();
  const { documents, isLoading } = useSelector((state) => state.documents);
  const { token } = useSelector((state) => state.auth);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [aiQuery, setAiQuery] = useState("");
  const [aiResponse, setAiResponse] = useState("");
  const [selectedDocForAI, setSelectedDocForAI] = useState(null);

  useEffect(() => {
    dispatch(getDocuments());
  }, [dispatch]);

  const filteredDocuments = documents?.filter((doc) =>
    doc.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleFileSelect = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setUploading(true);
    const formData = new FormData();
    formData.append("document", selectedFile);

    try {
      await dispatch(uploadDocument(formData));
      setSelectedFile(null);
      document.getElementById("fileInput").value = "";
    } catch (error) {
      console.error("Upload failed:", error);
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this document?")) {
      dispatch(deleteDocument(id));
    }
  };

  const handleAIQuery = async () => {
    if (!aiQuery || !selectedDocForAI) return;

    try {
      const response = await axios.post(
        "http://localhost:5000/api/ai/ask-document",
        {
          documentId: selectedDocForAI,
          question: aiQuery,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setAiResponse(response.data.answer);
    } catch (error) {
      console.error("AI query failed:", error);
      setAiResponse("Error: Could not get AI response");
    }
  };

  const handleGetSummary = async (docId) => {
    try {
      const response = await axios.post(
        `http://localhost:5000/api/ai/summarize/${docId}`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert(`Summary: ${response.data.summary}`);
    } catch (error) {
      console.error("Summarization failed:", error);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Documents</h1>
        <p className="text-gray-600 mt-1">
          Upload, manage, and analyze your legal documents
        </p>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">
          Upload New Document
        </h2>
        <div className="flex gap-4 items-end">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Document
            </label>
            <input
              id="fileInput"
              type="file"
              onChange={handleFileSelect}
              accept=".pdf,.doc,.docx"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
            />
          </div>
          <button
            onClick={handleUpload}
            disabled={!selectedFile || uploading}
            className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Upload className="w-4 h-4" />
            {uploading ? "Uploading..." : "Upload"}
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search documents..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-600 focus:border-transparent"
          />
        </div>
      </div>

      {/* AI Document Analysis */}
      <div className="bg-gradient-to-br from-purple-50 to-indigo-50 rounded-xl shadow-md p-6 border-2 border-purple-200">
        <div className="flex items-center gap-3 mb-4">
          <Bot className="w-6 h-6 text-purple-600" />
          <h2 className="text-xl font-bold text-gray-900">
            AI Document Assistant
          </h2>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Document
            </label>
            <select
              value={selectedDocForAI || ""}
              onChange={(e) => setSelectedDocForAI(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
            >
              <option value="">Choose a document</option>
              {documents?.map((doc) => (
                <option key={doc._id} value={doc._id}>
                  {doc.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Ask a Question
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={aiQuery}
                onChange={(e) => setAiQuery(e.target.value)}
                placeholder="What would you like to know about this document?"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-600 focus:border-transparent"
              />
              <button
                onClick={handleAIQuery}
                disabled={!aiQuery || !selectedDocForAI}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition disabled:opacity-50"
              >
                Ask AI
              </button>
            </div>
          </div>
          {aiResponse && (
            <div className="p-4 bg-white rounded-lg border border-purple-200">
              <p className="text-sm font-medium text-gray-700 mb-2">
                AI Response:
              </p>
              <p className="text-gray-900">{aiResponse}</p>
            </div>
          )}
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocuments && filteredDocuments.length > 0 ? (
          filteredDocuments.map((doc) => (
            <div
              key={doc._id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <FileText className="w-10 h-10 text-indigo-600" />
                  <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                    {doc.fileType || "PDF"}
                  </span>
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                  {doc.name}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {new Date(
                    doc.uploadedAt || doc.createdAt
                  ).toLocaleDateString()}
                </p>
                <div className="space-y-2">
                  <button
                    onClick={() => handleGetSummary(doc._id)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-sm"
                  >
                    <Bot className="w-4 h-4" />
                    Get Summary
                  </button>
                  <div className="flex gap-2">
                    <button className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition text-sm">
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                    <button
                      onClick={() => handleDelete(doc._id)}
                      className="flex items-center justify-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition text-sm"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full bg-white rounded-xl shadow-md p-12 text-center">
            <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No documents yet
            </h3>
            <p className="text-gray-600">
              Upload your first document to get started
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClientDocuments;
