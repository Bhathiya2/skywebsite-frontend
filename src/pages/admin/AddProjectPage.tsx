import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { projectApi } from "../../api/productApi";
import { ArrowLeft, Save, Loader, Plus, X } from "lucide-react";

interface ProjectFormData {
  projectName: string;
  projectType: string;
  projectDate: string;
  client: string;
  teamSize: string;
  duration: string;
  projectOverview: string;
  challenges: string;
  ourSolution: string;
  resultsImpact: string;
}

const projectTypeOptions = [
  "Web Development",
  "IOT",
  "Software",
  "Mobile",
  "AI",
];

const AddProjectPage: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [technologyInput, setTechnologyInput] = useState("");
  const [technologies, setTechnologies] = useState<string[]>([]);
  const [projectImage, setProjectImage] = useState<File | null>(null);
  const [formData, setFormData] = useState<ProjectFormData>({
    projectName: "",
    projectType: "Web Development",
    projectDate: "",
    client: "",
    teamSize: "",
    duration: "",
    projectOverview: "",
    challenges: "",
    ourSolution: "",
    resultsImpact: "",
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleTechnologyAdd = () => {
    const value = technologyInput.trim();
    if (!value) {
      return;
    }

    if (technologies.includes(value)) {
      setTechnologyInput("");
      return;
    }

    setTechnologies((prev) => [...prev, value]);
    setTechnologyInput("");
  };

  const handleTechnologyKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleTechnologyAdd();
    }
  };

  const removeTechnology = (tech: string) => {
    setTechnologies((prev) => prev.filter((item) => item !== tech));
  };

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    setProjectImage(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (
      !formData.projectName ||
      !formData.projectDate ||
      !formData.client ||
      !formData.teamSize ||
      !formData.duration ||
      !formData.projectOverview ||
      !formData.challenges ||
      !formData.ourSolution ||
      !formData.resultsImpact
    ) {
      setError("Please fill all required fields.");
      return;
    }

    if (technologies.length === 0) {
      setError("Please add at least one technology.");
      return;
    }

    setLoading(true);
    try {
      const payload = new FormData();
      payload.append("project_name", formData.projectName);
      payload.append("project_type", formData.projectType);
      payload.append("project_date", formData.projectDate);
      payload.append("client", formData.client);
      payload.append("team_size", formData.teamSize);
      payload.append("duration", formData.duration);
      payload.append("project_overview", formData.projectOverview);
      payload.append("challenges", formData.challenges);
      payload.append("our_solution", formData.ourSolution);
      payload.append("results_impact", formData.resultsImpact);
      payload.append("status", "Active");

      technologies.forEach((tech) => payload.append("technologies[]", tech));

      if (projectImage) {
        payload.append("project_image", projectImage);
      }

      const response = await projectApi.create(payload);
      if (response) {
        navigate("/admin/projects");
      }
    } catch (err: any) {
      const errorMsg =
        err?.response?.data?.message || "Failed to create project";
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <button
          onClick={() => navigate("/admin/projects")}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft size={20} />
          Back to Projects
        </button>

        <div className="bg-white rounded-lg shadow p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Add New Project</h1>
          <p className="text-gray-600 mb-8">
            Create a project and save full case-study details to the database
          </p>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-800 text-sm font-medium">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Project Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Name *
              </label>
              <input
                type="text"
                name="projectName"
                value={formData.projectName}
                onChange={handleInputChange}
                placeholder="e.g., Smart Inventory System"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              />
            </div>

            {/* Project Type and Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Type *
                </label>
                <select
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                >
                  {projectTypeOptions.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Date *
                </label>
                <input
                  type="date"
                  name="projectDate"
                  value={formData.projectDate}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  required
                />
              </div>
            </div>

            {/* Client, Team Size, Duration */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Client *
                </label>
                <input
                  type="text"
                  name="client"
                  value={formData.client}
                  onChange={handleInputChange}
                  placeholder="e.g., ABC Corporation"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Team Size *
                </label>
                <input
                  type="number"
                  min={1}
                  name="teamSize"
                  value={formData.teamSize}
                  onChange={handleInputChange}
                  placeholder="e.g., 6"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Duration *
                </label>
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  placeholder="e.g., 4 months"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  required
                />
              </div>
            </div>

            {/* Technologies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Technologies *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={technologyInput}
                    onChange={(e) => setTechnologyInput(e.target.value)}
                    onKeyDown={handleTechnologyKeyDown}
                    placeholder="Add technology and press +"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={handleTechnologyAdd}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                    aria-label="Add technology"
                  >
                    <Plus size={18} />
                  </button>
                </div>
                {technologies.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {technologies.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
                      >
                        {tech}
                        <button
                          type="button"
                          onClick={() => removeTechnology(tech)}
                          className="text-blue-800 hover:text-blue-900"
                          aria-label={`Remove ${tech}`}
                        >
                          <X size={14} />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Project Image
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                />
                {projectImage && (
                  <p className="text-xs text-gray-500 mt-2">Selected: {projectImage.name}</p>
                )}
              </div>
            </div>

            {/* Case Study Details */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Overview *
              </label>
              <textarea
                name="projectOverview"
                value={formData.projectOverview}
                onChange={handleInputChange}
                placeholder="High-level summary of the project"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Challenges *
              </label>
              <textarea
                name="challenges"
                value={formData.challenges}
                onChange={handleInputChange}
                placeholder="Main problems faced during execution"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Our Solution *
              </label>
              <textarea
                name="ourSolution"
                value={formData.ourSolution}
                onChange={handleInputChange}
                placeholder="How your team solved those challenges"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Results & Impact *
              </label>
              <textarea
                name="resultsImpact"
                value={formData.resultsImpact}
                onChange={handleInputChange}
                placeholder="Business or technical outcomes"
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
                required
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6 border-t">
              <button
                type="button"
                onClick={() => navigate("/admin/projects")}
                className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition font-medium"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <Loader size={20} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={20} />
                    Save Project
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AddProjectPage;
