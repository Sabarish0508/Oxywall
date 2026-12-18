import React, { useEffect, useState } from 'react';
import { extractApiError, IMAGE_ASSETS, publicApi } from '../services/api';
import { AlertCircle, MapPin, X, Eye, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SmartImage from '../components/SmartImage';

const Projects: React.FC = () => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeProject, setActiveProject] = useState<any | null>(null);
  const [showBeforeId, setShowBeforeId] = useState<number | string | null>(null);

  useEffect(() => {
    publicApi
      .getProjects()
      .then((data) => setProjects(data))
      .catch((err) => setError(extractApiError(err, 'Unable to load projects from backend.')))
      .finally(() => setLoading(false));
  }, []);

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))];

  const visibleProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="bg-gray-50 py-12 px-4 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10 text-center max-w-3xl mx-auto">
          <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">
            Installed Across Delhi-NCR
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">
            Our Successful <span className="text-emerald-600">Case Studies</span>
          </h1>
          <p className="text-gray-500 text-lg">
            Transforming residential towers, tech campuses, and studios. See how we integrated nature into modern architecture.
          </p>
        </div>

        {/* Category Filter Tabs */}
        {!loading && projects.length > 0 && (
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-white text-gray-600 border border-gray-200 hover:border-emerald-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"></div>
          </div>
        ) : error ? (
          <div className="text-center py-20 text-rose-500 bg-white rounded-3xl border border-rose-100 p-8">
            <AlertCircle className="h-12 w-12 mx-auto mb-4" />
            <p className="font-semibold">{error}</p>
          </div>
        ) : visibleProjects.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <AlertCircle className="h-12 w-12 mx-auto mb-4" />
            <p>No projects found in the database.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {visibleProjects.map((proj, i) => {
              const stats = proj.stats?.split(',') || [];
              const projId = proj.id || i;
              const isShowingBefore = showBeforeId === projId;
              const displayImg = isShowingBefore
                ? proj.beforeImageUrl || IMAGE_ASSETS.concreteBefore
                : proj.imageUrl || IMAGE_ASSETS.officeLivingWall;

              return (
                <div
                  key={projId}
                  className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl border border-gray-100 transition-all duration-500 flex flex-col"
                >
                  <div className="relative h-80 overflow-hidden">
                    <SmartImage
                      src={displayImg}
                      alt={proj.title}
                      className={`w-full h-full object-cover transition-transform duration-700 ${
                        isShowingBefore ? 'grayscale' : 'group-hover:scale-105'
                      }`}
                    />
                    <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold text-emerald-800 uppercase tracking-widest shadow-sm">
                      {proj.category}
                    </div>
                    <div className="absolute top-4 right-4 flex items-center space-x-2">
                      <button
                        onClick={() => setShowBeforeId(isShowingBefore ? null : projId)}
                        className="bg-gray-900/80 hover:bg-gray-900 backdrop-blur-md text-white px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors"
                      >
                        {isShowingBefore ? 'Show After' : 'Show Before'}
                      </button>
                      <button
                        onClick={() => setActiveProject(proj)}
                        className="p-2 bg-white/95 hover:bg-white text-gray-800 rounded-full shadow-sm transition-colors"
                        title="View Project Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="p-8 flex-grow flex flex-col justify-between">
                    <div>
                      <div className="mb-4">
                        <h3 className="text-2xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
                          {proj.title}
                        </h3>
                        <p className="text-emerald-600 text-sm font-semibold inline-flex items-center mt-1">
                          <MapPin className="h-3.5 w-3.5 mr-1" />
                          {proj.location}
                        </p>
                      </div>
                      <p className="text-gray-600 leading-relaxed mb-6">{proj.description}</p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-100">
                      {stats.map((stat: string, si: number) => (
                        <div key={si} className="bg-emerald-50/70 rounded-xl p-3 text-center">
                          <p className="text-[10px] text-emerald-700/70 uppercase font-bold">Measured</p>
                          <p className="text-emerald-800 font-extrabold text-sm mt-0.5">{stat.trim()}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-14 bg-emerald-50 p-10 rounded-[3rem] border border-emerald-100 text-center">
          <h3 className="text-2xl font-bold mb-4 text-gray-900">Want to see a live site installation?</h3>
          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            We organize guided tours of our successful installations for homeowners, architects, and society managers.
          </p>
          <Link
            to="/booking"
            className="inline-flex items-center bg-emerald-600 text-white px-10 py-4 rounded-full font-bold hover:bg-emerald-700 transition-all shadow-md transform hover:scale-105"
          >
            Schedule Tour <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>

      {/* Project Lightbox Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-72">
              <SmartImage
                src={activeProject.imageUrl}
                alt={activeProject.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 p-2 bg-white/90 rounded-full text-gray-800 hover:bg-white"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="bg-emerald-100 text-emerald-800 text-xs font-bold uppercase px-3 py-1 rounded-full">
                  {activeProject.category}
                </span>
                <span className="text-sm text-gray-500 flex items-center">
                  <MapPin className="h-4 w-4 mr-1 text-emerald-600" />
                  {activeProject.location}
                </span>
              </div>
              <h3 className="text-2xl font-extrabold text-gray-900">{activeProject.title}</h3>
              <p className="text-gray-600 leading-relaxed">{activeProject.description}</p>
              <div className="pt-4 flex justify-end">
                <Link
                  to="/booking"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-full font-bold text-sm"
                >
                  Request Similar Wall
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Projects;
