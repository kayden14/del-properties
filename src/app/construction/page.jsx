import prisma from '@/lib/prisma';
import BuildingEstimator from '@/components/BuildingEstimator';
import ProjectImage from '@/components/ProjectImage';
import { Hammer, Building2, CheckCircle2, ShieldCheck, ArrowRight, Sparkles, Layers } from 'lucide-react';

export const metadata = {
  title: 'Construction & Development Portal | DELproperties',
  description:
    'Plan your build with our interactive building cost estimator. Partnered with licensed Lagos and Osun structural engineering firms with Danethicals Escrow Guard milestone releases.',
};

async function getProjects() {
  try {
    return await prisma.constructionProject.findMany({
      orderBy: { createdAt: 'desc' },
    });
  } catch (err) {
    return [];
  }
}

export default async function ConstructionPage() {
  const projects = await getProjects();

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* ─── HERO SECTION ─────────────────────────────────────────── */}
      <section className="bg-gradient-to-b from-slate-950 via-emerald-950 to-slate-950 text-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-800">
            <Hammer className="w-4 h-4 text-emerald-400" />
            <span>Integrated Construction & Engineering Desk</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
            Build Smarter. Escrow-Secured Tranches.
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            In partnership with our affiliated Lagos and Osun structural engineering firm, Danethicals Limited offers seamless architectural renders, project budgeting, and milestone-controlled construction.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-4 text-xs font-semibold text-emerald-200">
            <span className="flex items-center gap-1.5 bg-emerald-900/60 px-3 py-1.5 rounded-full border border-emerald-700/50">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Lagos Engineering Standards</span>
            </span>
            <span className="flex items-center gap-1.5 bg-emerald-900/60 px-3 py-1.5 rounded-full border border-emerald-700/50">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Ile-Ife & Osun Local Ground Team</span>
            </span>
            <span className="flex items-center gap-1.5 bg-emerald-900/60 px-3 py-1.5 rounded-full border border-emerald-700/50">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Funds Locked in Escrow Tranches</span>
            </span>
          </div>
        </div>
      </section>

      {/* ─── INTERACTIVE ESTIMATOR ─────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BuildingEstimator />
      </section>

      {/* ─── PARTNER PROJECT PORTFOLIO SHOWCASE ───────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="portfolio">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>3D Renders & Completed Builds</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Featured Engineering Portfolio
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Executed by our partner Lagos and Osun construction affiliates.
            </p>
          </div>
        </div>

        {projects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((proj) => {
              let images = [];
              try {
                images = JSON.parse(proj.images || '[]');
              } catch (e) {
                images = [];
              }
              const displayImg = images[0] || '/images/sample/duplex-exterior.jpg';

              return (
                <div
                  key={proj.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200/90 shadow-lg hover:shadow-xl transition group flex flex-col justify-between"
                >
                  <div className="relative aspect-[16/10] bg-slate-900 overflow-hidden">
                    <ProjectImage
                      src={displayImg}
                      alt={proj.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                    />
                    <div className="absolute top-3 left-3 bg-slate-900/90 text-white text-[11px] font-bold px-2.5 py-1 rounded-md backdrop-blur-md">
                      {proj.category.replace(/_/g, ' ')}
                    </div>
                    <div className="absolute bottom-3 left-3 bg-emerald-600 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                      {proj.status}
                    </div>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-xs text-slate-400 block mb-1">{proj.location}</span>
                      <h3 className="font-bold text-base text-slate-900 leading-snug mb-2">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                        {proj.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                      <span className="font-semibold text-emerald-700 flex items-center gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Escrow Managed</span>
                      </span>
                      <a
                        href="#estimator"
                        className="font-bold text-slate-800 hover:text-emerald-600 transition"
                      >
                        Estimate Similar Build →
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Portfolio projects loading...
          </div>
        )}
      </section>
    </div>
  );
}
