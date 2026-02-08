/**
 * LoadingSkeleton Component - Loading states during data fetching
 * Feature: 003-nextjs-frontend-integration
 * Agent: frontend-agent
 */

export default function LoadingSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, index) => (
        <div
          key={index}
          className="glass shadow-lg rounded-xl p-5 animate-pulse border border-slate-700/50"
        >
          <div className="flex items-start space-x-4">
            <div className="h-5 w-5 bg-slate-700/50 rounded mt-1.5"></div>
            <div className="flex-1 space-y-3">
              <div className="h-6 bg-slate-700/50 rounded-lg w-3/4"></div>
              <div className="h-4 bg-slate-700/50 rounded-lg w-full"></div>
              <div className="h-3 bg-slate-700/50 rounded-lg w-1/4"></div>
            </div>
            <div className="flex space-x-2">
              <div className="h-9 w-14 bg-slate-700/50 rounded-lg"></div>
              <div className="h-9 w-16 bg-slate-700/50 rounded-lg"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
