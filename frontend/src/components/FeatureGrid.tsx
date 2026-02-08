/**
 * Feature Grid Component
 * Feature: 004-ui-refinement
 * User Story: US1 - Landing Page Experience
 */

export default function FeatureGrid() {
  const features = [
    {
      title: 'Task Management',
      description: 'Create, organize, and track your tasks efficiently',
      icon: '✓',
    },
    {
      title: 'Secure Data',
      description: 'Your data is protected with industry-standard encryption',
      icon: '🔒',
    },
    {
      title: 'Responsive Design',
      description: 'Works seamlessly on desktop, tablet, and mobile devices',
      icon: '📱',
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-center mb-16 text-slate-100">
          Why Choose <span className="gradient-text">Todo App</span>?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="glass p-8 rounded-2xl hover:bg-slate-800/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/20 group"
            >
              <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">{feature.icon}</div>
              <h3 className="text-2xl font-semibold mb-3 text-slate-100">
                {feature.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
